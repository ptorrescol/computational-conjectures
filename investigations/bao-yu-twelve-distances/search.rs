// Exhaustive search for lattice sets of a given size with at most twelve distances.
// Fixes a diameter vector v, then chooses the allowed squared distances one at a time.
// A partial list is dropped when no completion can leave enough candidate points.
// With filter 1, lists that miss the divisibility requirements in the note are dropped.
// Logs in logs/ came from this program; the runs through 169 used a build that stopped on
// pools above 128 points instead of reporting them, which never happened.
// Usage: search <size> <min squared diameter> <max squared diameter> <filter 0|1> <threads> [only this x coordinate of v]
use std::sync::atomic::{AtomicUsize, Ordering};
use std::sync::Mutex;
use std::time::Instant;

// Linux builds use musl, whose malloc is slow under many threads. This keeps a free list
// per thread for each small size class and only asks the system for new blocks.
mod fastalloc {
    use std::alloc::{GlobalAlloc, Layout, System};
    use std::cell::UnsafeCell;
    const STEP: usize = 16;
    const CLASSES: usize = 512; // blocks up to 8 KiB
    pub struct Cache;
    thread_local! {
        static FREE: UnsafeCell<[*mut u8; CLASSES]> = const { UnsafeCell::new([std::ptr::null_mut(); CLASSES]) };
    }
    fn class(l: &Layout) -> Option<usize> {
        if l.align() > STEP || l.size() == 0 { return None; }
        let c = (l.size() + STEP - 1) / STEP;
        if c < CLASSES { Some(c) } else { None }
    }
    unsafe impl GlobalAlloc for Cache {
        unsafe fn alloc(&self, l: Layout) -> *mut u8 {
            match class(&l) {
                None => unsafe { System.alloc(l) },
                Some(c) => {
                    let head = FREE.try_with(|f| unsafe {
                        let f = &mut *f.get();
                        let p = f[c];
                        if !p.is_null() { f[c] = *(p as *mut *mut u8); }
                        p
                    }).unwrap_or(std::ptr::null_mut());
                    if !head.is_null() { head } else { unsafe { System.alloc(Layout::from_size_align_unchecked(c * STEP, STEP)) } }
                }
            }
        }
        unsafe fn dealloc(&self, p: *mut u8, l: Layout) {
            match class(&l) {
                None => unsafe { System.dealloc(p, l) },
                Some(c) => {
                    let kept = FREE.try_with(|f| unsafe {
                        let f = &mut *f.get();
                        *(p as *mut *mut u8) = f[c];
                        f[c] = p;
                    }).is_ok();
                    if !kept { unsafe { System.dealloc(p, Layout::from_size_align_unchecked(c * STEP, STEP)) } }
                }
            }
        }
    }
}
#[global_allocator]
static GLOBAL: fastalloc::Cache = fastalloc::Cache;

const BUDGET: usize = 12;
const PLANAR_MAX: [usize; 7] = [1, 3, 5, 7, 9, 12, 13];
fn q(x: i32, y: i32) -> i32 { x * x + x * y + y * y }

struct Ctx {
    d: i32, size: usize, norms: Vec<i32>, w: Vec<Vec<i32>>, req: Vec<(i32, i32)>,
    // suffix[r][i]: multiples of the r-th divisor among norms[i..]
    suffix: Vec<Vec<i32>>,
    lens: Vec<(i32, i32)>, a0: Vec<usize>, a1: Vec<usize>,
}
#[derive(Clone)]
struct State { i: usize, k: usize, chosen: Vec<usize>, base: i32, gain: Vec<i32>, have: Vec<i32> }
#[derive(Default)]
struct Out { nodes: u64, leaves: u64, clique: u64, found: Vec<(Vec<i32>, Vec<(i32, i32)>)> }

fn take(c: &Ctx, s: &State) -> State {
    let mut t = s.clone();
    let u = s.i;
    t.base += s.gain[u];
    for x in 0..c.norms.len() { if x != u { t.gain[x] += c.w[u][x]; } }
    for (r, &(n, _)) in c.req.iter().enumerate() { if c.norms[u] % n == 0 { t.have[r] += 1; } }
    t.chosen.push(u); t.i += 1; t.k -= 1;
    t
}
fn alive(c: &Ctx, s: &State) -> bool {
    let n = c.norms.len() - 1; // the last entry is d itself, already chosen
    if n - s.i < s.k { return false; }
    for (r, &(_, need)) in c.req.iter().enumerate() {
        if s.have[r] + (s.k as i32).min(c.suffix[r][s.i]) < need { return false; }
    }
    // Twice an upper bound on the final pool: pairs of new norms are shared between both.
    let target = 2 * (c.size as i32 - 2);
    if s.k == 0 { return 2 * s.base >= target; }
    let mut best: Vec<i32> = Vec::with_capacity(n - s.i);
    let mut row: Vec<i32> = Vec::with_capacity(n - s.i);
    for u in s.i..n {
        row.clear();
        for x in s.i..n { if x != u { row.push(c.w[u][x]); } }
        let m = s.k - 1;
        if m > 0 && m < row.len() { row.select_nth_unstable_by(m - 1, |a, b| b.cmp(a)); row.truncate(m); }
        let extra: i32 = if m == 0 { 0 } else { row.iter().sum() };
        best.push(2 * s.gain[u] + extra);
    }
    if s.k < best.len() { best.select_nth_unstable_by(s.k - 1, |a, b| b.cmp(a)); best.truncate(s.k); }
    2 * s.base + best.iter().sum::<i32>() >= target
}
fn keep(conf: &[u128], verts: u128, target: u32, nodes: &mut u64) -> Option<u128> {
    *nodes += 1;
    let size = verts.count_ones();
    if size < target { return None; }
    let (mut free, mut left, mut pairs, mut edge) = (verts, verts, 0, None);
    while left != 0 {
        let u = left.trailing_zeros() as usize;
        left &= left - 1; free &= !(1u128 << u);
        let c = conf[u] & free;
        if c != 0 {
            let x = c.trailing_zeros() as usize;
            free &= !(1u128 << x); left &= !(1u128 << x);
            pairs += 1; edge = Some((u, x));
        }
    }
    if size - pairs < target { return None; }
    match edge {
        None => Some(verts),
        Some((a, b)) => keep(conf, verts & !(1u128 << a), target, nodes).or_else(|| keep(conf, verts & !(1u128 << b), target, nodes)),
    }
}
fn leaf(c: &Ctx, s: &State, out: &mut Out) {
    out.leaves += 1;
    let last = c.norms.len() - 1;
    let mut on = vec![false; c.norms.len()];
    let mut allowed = vec![false; 4 * c.d as usize + 1];
    for &u in s.chosen.iter().chain([&last]) { on[u] = true; allowed[c.norms[u] as usize] = true; }
    let pool: Vec<(i32, i32)> = (0..c.lens.len()).filter(|&i| on[c.a0[i]] && on[c.a1[i]]).map(|i| c.lens[i]).collect();
    assert_eq!(pool.len() as i32, s.base);
    if pool.len() > 128 { // bitsets hold 128 points; never seen through diameter 13, but report instead of stopping
        let mut list: Vec<i32> = s.chosen.iter().map(|&u| c.norms[u]).collect(); list.push(c.d); list.sort();
        println!("  OVERFLOW d {} pool {} list {:?}", c.d, pool.len(), list); return;
    }
    let mut conf = vec![0u128; pool.len()];
    for i in 0..pool.len() { for j in 0..pool.len() {
        if i != j && !allowed[q(pool[i].0 - pool[j].0, pool[i].1 - pool[j].1) as usize] { conf[i] |= 1 << j; }
    } }
    let all = if pool.len() == 128 { !0 } else { (1u128 << pool.len()) - 1 };
    if let Some(m) = keep(&conf, all, c.size as u32 - 2, &mut out.clique) {
        let mut list: Vec<i32> = s.chosen.iter().map(|&u| c.norms[u]).collect();
        list.push(c.d); list.sort();
        out.found.push((list, (0..pool.len()).filter(|&i| m >> i & 1 == 1).map(|i| pool[i]).collect()));
    }
}
fn dfs(c: &Ctx, s: &State, out: &mut Out, split: Option<(usize, &mut Vec<State>)>) {
    out.nodes += 1;
    if !alive(c, s) { return; }
    if s.k == 0 { leaf(c, s, out); return; }
    let mut skip = s.clone(); skip.i += 1;
    match split {
        Some((depth, tasks)) if s.i >= depth => tasks.push(s.clone()),
        Some((depth, tasks)) => { dfs(c, &take(c, s), out, Some((depth, tasks))); dfs(c, &skip, out, Some((depth, tasks))); }
        None => { dfs(c, &take(c, s), out, None); dfs(c, &skip, out, None); }
    }
}
fn main() {
    let a: Vec<i32> = std::env::args().skip(1).map(|s| s.parse().unwrap()).collect();
    let (size, lo, hi, filter, threads) = (a[0] as usize, a[1], a[2], a[3] == 1, a[4] as usize);
    let r = ((4 * hi) as f64 / 3.0).sqrt() as i32 + 1;
    let mut reps: Vec<(i32, i32, i32)> = vec![];
    for x in 1..=r { for y in 0..=x { let d = q(x, y); if d >= lo && d <= hi { reps.push((d, x, y)); } } }
    if let Some(&x) = a.get(5) { reps.retain(|r| r.1 == x); }
    reps.sort();
    let mut req = vec![];
    if filter { for n in 2..size {
        let is_norm = (1..=r + 40).any(|x| (0..=x).any(|y| q(x, y) == n as i32));
        if is_norm { let need = PLANAR_MAX.iter().position(|&g| g >= size.div_ceil(n)).unwrap(); req.push((n as i32, need as i32)); }
    } }
    println!("size {size} filter {filter} requirements {req:?}");
    let start = Instant::now();
    for (d, vx, vy) in reps {
        let t = Instant::now();
        let mut lens = vec![];
        for x in -r..=r { for y in -r..=r {
            let (p, o) = (q(x, y), q(x - vx, y - vy));
            if p > 0 && o > 0 && p <= d && o <= d { lens.push((x, y)); }
        } }
        let mut norms: Vec<i32> = vec![];
        for x in 0..=r { for y in 0..=x { let n = q(x, y); if n > 0 && n < d { norms.push(n); } } }
        norms.sort(); norms.dedup();
        let count = |n: i32| lens.iter().filter(|&&(x, y)| q(x, y) == n || q(x - vx, y - vy) == n).count();
        norms.sort_by_key(|&n| std::cmp::Reverse(count(n)));
        norms.push(d);
        let m = norms.len();
        let at = |n: i32| norms.iter().position(|&z| z == n).unwrap();
        let a0: Vec<usize> = lens.iter().map(|&(x, y)| at(q(x, y))).collect();
        let a1: Vec<usize> = lens.iter().map(|&(x, y)| at(q(x - vx, y - vy))).collect();
        let mut w = vec![vec![0; m]; m];
        for i in 0..lens.len() { let (p, o) = (a0[i], a1[i]); w[p][o] += 1; if p != o { w[o][p] += 1; } }
        let suffix = req.iter().map(|&(n, _)| (0..m).map(|i| norms[i..m - 1].iter().filter(|&&z| z % n == 0).count() as i32).collect()).collect();
        let gain: Vec<i32> = (0..m).map(|u| w[u][u] + if u != m - 1 { w[u][m - 1] } else { 0 }).collect();
        let root = State { i: 0, k: (BUDGET - 1).min(m - 1), chosen: vec![], base: w[m - 1][m - 1], gain,
            have: req.iter().map(|&(n, _)| (d % n == 0) as i32).collect() };
        let c = Ctx { d, size, norms, w, req: req.clone(), suffix, lens, a0, a1 };
        let mut tasks = vec![]; let mut head = Out::default();
        dfs(&c, &root, &mut head, Some((14.min(m - 1), &mut tasks)));
        let next = AtomicUsize::new(0); let total = Mutex::new(head);
        std::thread::scope(|sc| for _ in 0..threads { sc.spawn(|| {
            let mut out = Out::default();
            loop { let i = next.fetch_add(1, Ordering::Relaxed); if i >= tasks.len() { break; } dfs(&c, &tasks[i], &mut out, None); }
            let mut g = total.lock().unwrap();
            g.nodes += out.nodes; g.leaves += out.leaves; g.clique += out.clique; g.found.extend(out.found);
        }); });
        let g = total.into_inner().unwrap();
        println!("d {d} v ({vx},{vy}) norms {m} lens {} nodes {} lists {} cliqueNodes {} feasible {} sec {:.2} total {:.1}",
            c.lens.len(), g.nodes, g.leaves, g.clique, g.found.len(), t.elapsed().as_secs_f64(), start.elapsed().as_secs_f64());
        for (l, p) in &g.found { println!("  FOUND {l:?} {p:?}"); }
    }
    println!("DONE {lo}..{hi}");
}

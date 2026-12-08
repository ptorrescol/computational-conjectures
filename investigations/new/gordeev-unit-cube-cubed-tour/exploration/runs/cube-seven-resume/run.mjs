import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Worker, isMainThread, parentPort } from "node:worker_threads";
import * as solver from "./solver.mjs";
import * as prior from "./solver.mjs?grid=16";

const read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const fileFor = (dir, id) => path.join(dir, "tasks", id + ".json");
const frontierFile = new URL("./frontier.json", import.meta.url);
function save(file, value) {
  fs.writeFileSync(file + ".tmp", JSON.stringify(value) + "\n");
  fs.renameSync(file + ".tmp", file);
}

function checkPartition(root, pieces, depth) {
  const start = BigInt("0b" + root.padEnd(depth, "0"));
  let current = start;
  for (const p of pieces.slice().sort()) {
    assert(p.startsWith(root) && /^[01]+$/.test(p) && p.length <= depth, "Invalid box path");
    assert.equal(BigInt("0b" + p.padEnd(depth, "0")), current, "Gap or overlap in saved partition");
    current += 1n << BigInt(depth - p.length);
  }
  assert.equal(current, start + (1n << BigInt(depth - root.length)), "Incomplete saved partition");
}

function loadPlan(previous) {
  const plan = read(frontierFile);
  const summary = read(path.join(previous, "summary.json"));
  assert(plan.priorJob === 42542 && summary.final && !summary.smoke && !summary.failure);
  assert(summary.requested === 1024 && summary.reports === 1024 && summary.pending === 462);
  assert(summary.status === "PARTIAL" && summary.gridLimit === 0 && !summary.witness);
  assert.equal(plan.pending.length, 389);
  assert.equal(plan.analytic.length, 73);
  const old = [];
  const expected = new Map([...plan.pending, ...plan.analytic].map((t) => [t.id, t]));
  assert.equal(expected.size, 462);
  let leaves = 0;
  for (let pattern = 0; pattern < 8; pattern++) {
    for (let i = 0; i < 128; i++) {
      const root = i.toString(2).padStart(7, "0");
      const id = `7-${pattern}-${root}`;
      const file = fileFor(previous, id);
      const raw = fs.readFileSync(file);
      assert.equal(createHash("sha256").update(raw).digest("hex"), plan.priorReports[id], `Prior report changed: ${id}`);
      const r = JSON.parse(raw);
      assert(r.id === id && r.pattern === pattern && r.path === root && !r.witness && !r.gridLimit.length);
      checkPartition(root, [...r.leaves.map(([p]) => p), ...r.pending], 60);
      for (const p of r.pending) {
        const key = `${pattern}-${p}`;
        const task = expected.get(key);
        assert(task && task.originalTask === id && task.pattern === pattern && task.path === p, "Unexpected pending box");
        expected.delete(key);
        const original = prior.boxAt(pattern, p);
        const lifted = solver.boxAt(pattern, p);
        assert.deepEqual(lifted.lo, original.lo.map((v) => 2 * v));
        assert.deepEqual(lifted.hi, original.hi.map((v) => 2 * v));
      }
      const cornerLeaves = r.leaves.filter(([, kind]) => kind === "corners").length;
      old.push({ id: "old-" + id, type: "audit", file, leaves: r.leaves.length, cornerLeaves });
      leaves += r.leaves.length;
    }
  }
  assert.equal(expected.size, 0);
  assert.equal(leaves, 268135);
  for (const t of plan.analytic) assert(solver.tetraZone(solver.boxAt(t.pattern, t.path)));
  for (const t of plan.pending) assert(!solver.tetraZone(solver.boxAt(t.pattern, t.path)));
  return { ...plan, leaves, old };
}

function audit(task, deadline) {
  const report = read(task.file);
  let verified = 0;
  for (const [box, kind, candidate] of report.leaves) {
    if (Date.now() >= deadline) break;
    const result = prior.verifyLeaf(prior.boxAt(report.pattern, box), kind, candidate, deadline);
    if (result === null) break;
    assert(result, `Invalid prior certificate in ${report.id} at ${box}`);
    verified++;
  }
  return { id: task.id, type: "audit", verified, expected: report.leaves.length,
    status: verified === report.leaves.length ? "REPLAYED" : "PARTIAL" };
}

async function run(directory, previous, smoke) {
  assert(smoke || process.env.SLURM_JOB_ID, "Use submit.slurm for a full run");
  const cpus = Number(process.env.SLURM_CPUS_PER_TASK || os.cpus().length);
  assert(Number.isSafeInteger(cpus) && cpus >= 1);
  const pool = smoke ? 4 : Math.max(1, cpus - 1);
  const plan = loadPlan(previous);
  const continuation = smoke
    ? [...plan.pending.slice(0, 3), plan.pending.at(-1)]
    : plan.pending;
  const auditJobs = (smoke ? plan.old.filter((t) => t.cornerLeaves > 0) : plan.old.slice()).sort((a, b) => smoke
    ? a.cornerLeaves - b.cornerLeaves : b.cornerLeaves - a.cornerLeaves);
  if (smoke) auditJobs.length = 4;
  const initialAuditors = Math.min(smoke ? 2 : 8, pool - 1);
  const limits = smoke ? { batch: 4000, resume: 600, audit: 600, boxes: 16 }
    : { batch: 17 * 60_000, resume: 120_000, audit: 90_000, boxes: 32_768 };
  fs.mkdirSync(directory);
  fs.mkdirSync(path.join(directory, "tasks"));
  save(path.join(directory, "manifest.json"), { smoke, version: 1, previousJob: 42542,
    priorArchiveSha256: plan.archiveSha256, grid: solver.grid, pool, limits,
    priorAnalyticBoxes: plan.analytic.length, expectedPriorLeaves: plan.leaves,
    resumeTasks: continuation.map((t) => t.id), auditTasks: auditJobs.map((t) => t.id) });
  const start = Date.now();
  const deadline = start + limits.batch;
  let resumed = 0;
  let auditing = 0;
  let completed = 0;
  let covered = 0;
  let audited = 0;
  let auditedAll = 0;
  let auditedLeaves = 0;
  let pending = 0;
  let gridLimit = 0;
  let leaves = 0;
  let processed = 0;
  let corners = 0;
  let bestOutside = null;
  let witness = null;
  let failed = null;
  let stopped = false;
  let nextLog = 0;
  const workers = [];
  function checkpoint(final = false) {
    const allCovered = !smoke && covered === continuation.length;
    const allAudited = !smoke && auditedAll === auditJobs.length && auditedLeaves === plan.leaves;
    const status = witness ? "COUNTEREXAMPLE" : !allCovered ? "PARTIAL"
      : allAudited ? "COVERED" : "COVERED_REPLAY_PENDING";
    const report = { final, smoke, failure: failed, elapsedSeconds: (Date.now() - start) / 1000,
      resume: { requested: continuation.length, assigned: resumed, completed, covered, processed, corners, leaves, pending, gridLimit },
      priorReplay: { requested: auditJobs.length, assigned: auditing, reports: audited, fullyReplayed: auditedAll,
        verifiedLeaves: auditedLeaves, expectedLeaves: plan.leaves },
      priorAnalyticBoxes: plan.analytic.length, bestOutside, witness, status };
    save(path.join(directory, "summary.json"), report);
    if (final || Date.now() >= nextLog) {
      console.log(JSON.stringify(report));
      nextLog = Date.now() + 15_000;
    }
  }

  function assign(prefersAudit) {
    if (prefersAudit && auditing < auditJobs.length) return auditJobs[auditing++];
    if (resumed < continuation.length) return { ...continuation[resumed++], type: "resume" };
    return auditJobs[auditing++];
  }
  function collect(r) {
    if (r.type === "audit") {
      audited++;
      auditedAll += Number(r.status === "REPLAYED");
      auditedLeaves += r.verified;
      return;
    }
    const parts = [...r.leaves.map(([p]) => p), ...r.gridLimit, ...r.pending];
    checkPartition(r.path, parts, 75);
    completed++;
    covered += Number(r.status === "COVERED");
    pending += r.pending.length;
    gridLimit += r.gridLimit.length;
    leaves += r.leaves.length;
    processed += r.processed;
    corners += r.corners;
    if (r.bestOutside && (!bestOutside || r.bestOutside.cost > bestOutside.cost)) {
      bestOutside = { ...r.bestOutside, pattern: r.pattern, task: r.id };
    }
    if (r.witness && !witness) {
      assert(solver.verifyWitness(r.witness.coordinates));
      witness = { ...r.witness, task: r.id };
    }
  }
  checkpoint();
  try {
    await Promise.all(Array.from({ length: Math.min(pool, continuation.length + auditJobs.length) }, (_, index) =>
      new Promise((resolve, reject) => {
        const worker = new Worker(new URL(import.meta.url));
        workers.push(worker);
        function dispatch() {
          if (stopped || witness || Date.now() >= deadline ||
              (resumed >= continuation.length && auditing >= auditJobs.length)) {
            resolve();
            return;
          }
          const task = assign(index < initialAuditors);
          const stop = Math.min(deadline, Date.now() + (task.type === "audit" ? limits.audit : limits.resume));
          worker.postMessage({ task, stop, boxes: limits.boxes });
        }
        worker.on("message", (r) => {
          try {
            collect(r);
            save(fileFor(directory, r.id), r);
            if ((completed + audited) % 8 === 0 || witness || Date.now() >= nextLog) checkpoint();
            dispatch();
          } catch (error) { reject(error); }
        });
        worker.on("error", reject);
        worker.on("exit", (code) => {
          if (!stopped) reject(new Error(`Worker exited early (${code})`));
        });
        dispatch();
      }),
    ));
  } catch (error) {
    failed = error.message;
    throw error;
  } finally {
    stopped = true;
    await Promise.allSettled(workers.map((worker) => worker.terminate()));
    checkpoint(true);
  }
}

if (isMainThread) {
  const [mode, first, second] = process.argv.slice(2);
  assert(first && ["--preflight", "--run", "--smoke"].includes(mode));
  if (mode === "--preflight") {
    const p = loadPlan(first);
    console.log(`Matched 42542: ${p.pending.length} remaining boxes, ${p.analytic.length} analytic boxes, ${p.leaves} prior leaves.`);
  } else {
    assert(second, "Usage: node run.mjs --run|--smoke OUTPUT PREVIOUS_RESULTS");
    await run(first, second, mode === "--smoke");
  }
} else {
  parentPort.on("message", ({ task, stop, boxes }) => {
    parentPort.postMessage(task.type === "audit" ? audit(task, stop) : solver.cover(task, stop, boxes));
  });
}

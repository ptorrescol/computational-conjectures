import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Worker, isMainThread, parentPort } from "node:worker_threads";
import { boxAt, certify, cover, exactWitness, explore, patterns, shortest } from "./cube-tour.mjs";

const families = ["single-corner", "split-corners", "boundary", "uniform"];
const saved = (directory, id) => path.join(directory, "tasks", id + ".json");
const taskFile = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const binary = (i, digits) => i.toString(2).padStart(digits, "0");

function sixTasks(depth) {
  return Array.from({ length: 2 ** depth }, (_, i) => patterns.map((_, pattern) => {
    const subbox = [...binary(i, depth)].reverse().join("");
    return { n: 6, pattern, path: subbox, id: `6-${pattern}-${subbox}` };
  })).flat();
}

function write(file, value) {
  fs.writeFileSync(file + ".tmp", JSON.stringify(value) + "\n");
  fs.renameSync(file + ".tmp", file);
}

function replay(directory) {
  const manifest = taskFile(path.join(directory, "manifest.json"));
  assert(manifest.version === 1 && !manifest.smoke, "Expected a full batch manifest");
  let boxes = 0;
  for (const task of sixTasks(6)) {
    const result = taskFile(saved(directory, task.id));
    assert(result.pattern === task.pattern && result.path === task.path);
    assert.equal(result.status, "COVERED");
    assert(!result.stalled.length && !result.unfinished.length);
    const leaves = new Map(result.certificates);
    assert.equal(leaves.size, result.certificates.length);
    function check(prefix) {
      if (leaves.has(prefix)) {
        const candidate = leaves.get(prefix);
        assert.equal(certify(boxAt(task.pattern, prefix), candidate).candidate, candidate);
        leaves.delete(prefix);
        boxes++;
        return;
      }
      assert(prefix.length < 36 && [...leaves.keys()].some((key) => key.startsWith(prefix)), "Gap in certificate");
      check(prefix + "0");
      check(prefix + "1");
    }
    check(task.path);
    assert.equal(leaves.size, 0, "Overlapping or extraneous boxes");
  }
  console.log(`Replayed exact six-point coverage of ${boxes} boxes.`);
}

async function batch(directory, smoke) {
  const allocation = Number(process.env.SLURM_CPUS_PER_TASK || os.cpus().length);
  assert(Number.isSafeInteger(allocation) && allocation >= 1);
  const poolSize = smoke ? 4 : Math.max(1, allocation - 1);
  const limits = smoke ? { 6: 400, 7: 100, 8: 100 } : { 6: 60_000, 7: 120_000, 8: 90_000 };
  const tasks6 = sixTasks(smoke ? 1 : 6);
  const search = [7, 8].flatMap((n) => Array.from({ length: smoke ? 2 : 8 }, (_, i) => ({
    n, id: `${n}-${i}`, seed: 9973 * n + 3571 * i, family: families[i % families.length],
  })));
  const tasks = [...search, ...tasks6];
  fs.mkdirSync(path.join(directory, "tasks"), { recursive: false });
  const batchLimit = smoke ? 1500 : 12 * 60_000;
  write(path.join(directory, "manifest.json"), { version: 1, smoke, poolSize, limits, batchLimit, tasks });
  const start = Date.now();
  const hardStop = start + batchLimit;
  const completed = [];
  let cursor = 0;
  let nextLog = 0;
  let stopping = false;
  let failure = null;
  const workers = [];
  function summary() {
    return Object.fromEntries([6, 7, 8].map((n) => {
      const requested = tasks.filter((task) => task.n === n).length;
      const reports = completed.filter((report) => report.n === n);
      if (n === 6) {
        const covered = reports.filter((report) => report.status === "COVERED").length;
        const sum = (get) => reports.reduce((count, report) => count + get(report), 0);
        return [n, { requested, reports: reports.length, covered,
          boxesChecked: sum((r) => r.checked), cornersChecked: sum((r) => r.corners),
          certifiedLeaves: sum((r) => r.certificates.length),
          gridLimitLeaves: sum((r) => r.stalled.length), unfinishedBranches: sum((r) => r.unfinished.length),
          status: covered === requested ? "COVERED" : "PARTIAL" }];
      }
      const witness = reports.find((r) => r.witness)?.witness ?? null;
      const best = reports.reduce((top, r) => r.best && (!top || r.best.cost > top.cost) ? r.best : top, null);
      return [n, { requested, reports: reports.length, evaluations: reports.reduce((sum, r) => sum + r.evaluations, 0),
        best, witness, status: witness ? "COUNTEREXAMPLE" : reports.length ? "SAMPLED" : "UNSTARTED" }];
    }));
  }
  const checkpoint = (final = false) => {
    const report = { elapsedSeconds: (Date.now() - start) / 1000, smoke, final, failure, sizes: summary() };
    write(path.join(directory, "summary.json"), report);
    if (final || Date.now() >= nextLog) {
      console.log(JSON.stringify(report));
      nextLog = Date.now() + 15_000;
    }
  };
  checkpoint();
  try {
    await Promise.all(Array.from({ length: Math.min(poolSize, tasks.length) }, () => new Promise((resolve, reject) => {
      const worker = new Worker(new URL(import.meta.url));
      workers.push(worker);
      const dispatch = () => {
        if (stopping || Date.now() >= hardStop || cursor >= tasks.length) {
          resolve();
          return;
        }
        const task = tasks[cursor++];
        const deadline = Math.min(hardStop, Date.now() + limits[task.n]);
        worker.postMessage({ task, deadline, smoke });
      };
      worker.on("message", (result) => {
        try {
          write(saved(directory, result.id), result);
          completed.push(result);
          if (result.witness) console.log(`Exact witness saved in tasks/${result.id}.json`);
          checkpoint();
          dispatch();
        } catch (error) { reject(error); }
      });
      worker.on("error", reject);
      worker.on("exit", (code) => {
        if (!stopping) reject(new Error(`Worker exited early (${code})`));
      });
      dispatch();
    })));
  } catch (error) {
    failure = error.message;
    throw error;
  } finally {
    stopping = true;
    await Promise.allSettled(workers.map((worker) => worker.terminate()));
    checkpoint(true);
  }
}

if (isMainThread) {
  const [mode, directory] = process.argv.slice(2);
  assert(directory && ["--run", "--smoke", "--replay", "--witness"].includes(mode),
    "Usage: node run.mjs --run|--smoke|--replay DIRECTORY, or --witness TASK_JSON");
  if (mode === "--replay") replay(directory);
  else if (mode === "--witness") {
    const record = taskFile(directory);
    assert(record.witness && record.witness.grid === 64);
    const certificate = exactWitness(record.witness.coordinates, record.n);
    assert(certificate, "Witness failed exact recheck");
    console.log(JSON.stringify(certificate));
  } else {
    if (mode === "--smoke") {
      assert.equal(shortest(4, new Float64Array([
        0, 1, 50, 1, 1, 0, 1, 50, 50, 1, 0, 1, 1, 50, 1, 0,
      ])), 4);
      assert.equal(exactWitness([0, 0, 0, 0, 64, 64, 64, 0, 64, 64, 64, 0, 0, 0, 0], 5), null);
    }
    fs.mkdirSync(directory);
    await batch(directory, mode === "--smoke");
  }
} else {
  parentPort.on("message", ({ task, deadline, smoke }) => {
    const result = task.n === 6 ? cover(task, deadline, smoke ? 12 : 20_000)
      : explore(task, deadline, smoke ? 4 : 20_000);
    parentPort.postMessage(result);
  });
}

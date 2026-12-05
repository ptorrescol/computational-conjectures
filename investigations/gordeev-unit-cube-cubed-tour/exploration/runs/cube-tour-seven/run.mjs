import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Worker, isMainThread, parentPort } from "node:worker_threads";
import { boxAt, cover, grid, patterns, verifyLeaf, verifyWitness } from "./seven.mjs";

const read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const record = (directory, id) => path.join(directory, "tasks", id + ".json");
function write(file, value) {
  fs.writeFileSync(file + ".tmp", JSON.stringify(value) + "\n");
  fs.renameSync(file + ".tmp", file);
}
function workUnits(depth) {
  return Array.from({ length: 2 ** depth }, (_, i) => {
    const bits = [...i.toString(2).padStart(depth, "0")].reverse().join("");
    return patterns.map((_, pattern) => ({ id: `7-${pattern}-${bits}`, pattern, path: bits }));
  }).flat();
}
const batchUnits = (depth, smoke) => smoke ? workUnits(depth).slice(0, 16) : workUnits(depth);

function replay(directory) {
  const manifest = read(path.join(directory, "manifest.json"));
  assert(manifest.version === 1 && manifest.grid === grid);
  assert(manifest.depth === 7);
  let covered = 0;
  let leaves = 0;
  let units = 0;
  const jobs = batchUnits(manifest.depth, manifest.smoke);
  for (const task of jobs) {
    const file = record(directory, task.id);
    if (!fs.existsSync(file)) continue;
    const report = read(file);
    assert(report.id === task.id && report.pattern === task.pattern && report.path === task.path);
    const pieces = [
      ...report.leaves.map(([p, kind, id]) => {
        assert(p.startsWith(task.path) && verifyLeaf(boxAt(task.pattern, p), kind, id));
        leaves++;
        return p;
      }),
      ...report.gridLimit,
      ...report.pending,
    ].sort();
    const start = BigInt("0b" + task.path.padEnd(60, "0"));
    let cursor = start;
    for (const p of pieces) {
      assert(p.startsWith(task.path) && /^[01]+$/.test(p) && p.length <= 60);
      assert.equal(BigInt("0b" + p.padEnd(60, "0")), cursor, "Gap or overlap in saved partition");
      cursor += 1n << BigInt(60 - p.length);
    }
    assert.equal(cursor, start + (1n << BigInt(60 - task.path.length)));
    if (report.witness) assert(verifyWitness(report.witness.coordinates));
    if (!report.gridLimit.length && !report.pending.length) covered++;
    units++;
  }
  const total = jobs.length;
  console.log(JSON.stringify({ replayedUnits: units, covered, total, leaves,
    status: !manifest.smoke && covered === total ? "COVERED" : "PARTIAL" }));
}

async function run(directory, smoke) {
  const cpus = Number(process.env.SLURM_CPUS_PER_TASK || os.cpus().length);
  assert(Number.isSafeInteger(cpus) && cpus >= 1);
  assert(smoke || process.env.SLURM_JOB_ID, "Use submit.slurm for a full run");
  const depth = 7;
  const jobs = batchUnits(depth, smoke);
  const pool = smoke ? 4 : Math.max(1, cpus - 1);
  const boxLimit = smoke ? 32 : 8192;
  const shardMs = smoke ? 350 : 40_000;
  const batchMs = smoke ? 2500 : 12 * 60_000;
  const start = Date.now();
  const deadline = start + batchMs;
  fs.mkdirSync(directory);
  fs.mkdirSync(path.join(directory, "tasks"));
  write(path.join(directory, "manifest.json"), { version: 1, smoke, grid, depth, pool, boxLimit, shardMs, batchMs });
  let queued = 0;
  let stopped = false;
  let failure = null;
  let witness = null;
  const totals = { reports: 0, covered: 0, processedBoxes: 0, checkedCorners: 0,
    leaves: { edge: 0, corners: 0, tetra: 0 }, gridLimit: 0, pending: 0, bestOutside: null };
  const perPattern = patterns.map(() => ({ reports: 0, covered: 0, gridLimit: 0, pending: 0 }));
  const workers = [];
  let nextLog = 0;
  function summary(final = false) {
    return { final, smoke, failure, elapsedSeconds: (Date.now() - start) / 1000, requested: jobs.length,
      assigned: queued, ...totals, perPattern, witness,
      status: witness ? "COUNTEREXAMPLE" : totals.covered === jobs.length ? "COVERED" : "PARTIAL" };
  }
  function collect(report) {
    const pattern = perPattern[report.pattern];
    for (const target of [totals, pattern]) {
      target.reports++;
      target.covered += Number(report.status === "COVERED");
      target.gridLimit += report.gridLimit.length;
      target.pending += report.pending.length;
    }
    totals.processedBoxes += report.processed;
    totals.checkedCorners += report.corners;
    for (const [, kind] of report.leaves) totals.leaves[kind]++;
    if (report.bestOutside && (!totals.bestOutside || report.bestOutside.cost > totals.bestOutside.cost)) {
      totals.bestOutside = { ...report.bestOutside, pattern: report.pattern, task: report.id };
    }
  }
  function checkpoint(final = false) {
    const s = summary(final);
    write(path.join(directory, "summary.json"), s);
    if (final || Date.now() >= nextLog) {
      console.log(JSON.stringify(s));
      nextLog = Date.now() + 15_000;
    }
  }
  checkpoint();
  try {
    await Promise.all(Array.from({ length: Math.min(pool, jobs.length) }, () => new Promise((resolve, reject) => {
      const worker = new Worker(new URL(import.meta.url));
      workers.push(worker);
      function dispatch() {
        if (stopped || witness || queued === jobs.length || Date.now() >= deadline) {
          resolve();
          return;
        }
        worker.postMessage({ task: jobs[queued++], deadline: Math.min(deadline, Date.now() + shardMs), boxLimit });
      }
      worker.on("message", (report) => {
        try {
          write(record(directory, report.id), report);
          collect(report);
          if (report.witness && !witness) witness = { task: report.id, ...report.witness };
          if (totals.reports % 8 === 0 || witness || Date.now() >= nextLog) checkpoint();
          dispatch();
        } catch (error) { reject(error); }
      });
      worker.on("error", reject);
      worker.on("exit", (code) => {
        if (!stopped) reject(new Error(`Worker exited early (${code})`));
      });
      dispatch();
    })));
  } catch (error) {
    failure = error.message;
    throw error;
  } finally {
    stopped = true;
    await Promise.allSettled(workers.map((worker) => worker.terminate()));
    checkpoint(true);
  }
}

if (isMainThread) {
  const [mode, directory] = process.argv.slice(2);
  assert(directory && ["--run", "--smoke", "--replay", "--witness"].includes(mode),
    "Pass --run, --smoke, --replay with an output directory, or --witness with a task file");
  if (mode === "--replay") replay(directory);
  else if (mode === "--witness") {
    const certificate = verifyWitness(read(directory).witness.coordinates);
    assert(certificate, "Witness failed exact replay");
    console.log(JSON.stringify(certificate));
  } else await run(directory, mode === "--smoke");
} else {
  parentPort.on("message", ({ task, deadline, boxLimit }) => {
    parentPort.postMessage(cover(task, deadline, boxLimit));
  });
}

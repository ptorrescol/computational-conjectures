import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";
import { boxAt, grid, tetraZone, verifyLeaf } from "./runs/cube-seven-resume/solver.mjs";

const read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const frontierFile = new URL("./runs/cube-seven-resume/frontier.json", import.meta.url);
const span = (bits) => BigInt("0b" + bits.padEnd(75, "0"));

function verifyTask(directory, task) {
  const report = read(path.join(directory, "tasks", task.id + ".json"));
  for (const key of ["id", "pattern", "path", "originalTask"]) {
    assert.equal(report[key], task[key]);
  }
  assert(report.status === "COVERED" && !report.gridLimit.length && !report.pending.length && !report.witness);
  let cursor = span(task.path);
  const leaves = report.leaves.slice().sort(([a], [b]) => a.localeCompare(b));
  for (const [location, kind, candidate] of leaves) {
    assert(location.startsWith(task.path) && /^[01]{7,75}$/.test(location));
    assert.equal(span(location), cursor, `Gap or overlap in ${task.id}`);
    cursor += 1n << BigInt(75 - location.length);
    assert(verifyLeaf(boxAt(task.pattern, location), kind, candidate), `Invalid certificate at ${location}`);
  }
  assert.equal(cursor, span(task.path) + (1n << BigInt(75 - task.path.length)));
  return leaves.length;
}

if (isMainThread) {
  const [directory, threads = "4"] = process.argv.slice(2);
  const workers = Number(threads);
  assert(directory && Number.isSafeInteger(workers) && workers >= 1 && workers <= 64);
  const source = read(frontierFile);
  const manifest = read(path.join(directory, "manifest.json"));
  assert(manifest.version === 1 && !manifest.smoke && manifest.previousJob === 42542 && manifest.grid === grid);
  assert.equal(manifest.priorArchiveSha256, source.archiveSha256);
  assert.deepEqual(manifest.resumeTasks, source.pending.map((t) => t.id));
  for (const task of source.analytic) assert(tetraZone(boxAt(task.pattern, task.path)));
  const batches = Array.from({ length: workers }, () => []);
  source.pending.forEach((task, i) => batches[i % workers].push(task));
  const counts = await Promise.all(batches.map((tasks) => new Promise((resolve, reject) => {
    const worker = new Worker(new URL(import.meta.url), { workerData: { tasks, directory } });
    worker.on("message", resolve);
    worker.on("error", reject);
    worker.on("exit", (code) => {
      if (code !== 0) reject(new Error(`Verifier worker exited with code ${code}`));
    });
  })));
  const total = counts.reduce((sum, count) => sum + count, 0);
  assert.equal(total, read(path.join(directory, "summary.json")).resume.leaves);
  console.log(`Replayed ${total} new leaves in ${source.pending.length} boxes and checked ${source.analytic.length} analytic boxes.`);
} else {
  const { directory, tasks } = workerData;
  const count = tasks.reduce((sum, task) => sum + verifyTask(directory, task), 0);
  parentPort.postMessage(count);
}

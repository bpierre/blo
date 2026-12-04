import assert from "node:assert/strict";
import { cpus } from "node:os";
import { addressSequence } from "../experimental/wasm/fixtures.js";
import { measure, median } from "../experimental/wasm/measure.js";
import { canvasPolyfill } from "./canvas-polyfill.js";
import { init, libraries } from "./libraries.js";

canvasPolyfill(globalThis);
init();
const nextAddresses = addressSequence();
const warmup = nextAddresses(1024);
const samples = 7;
const count = 4096;
const runs = Object.entries(libraries).map(([name, generate]) => {
  measure(generate, false, warmup, warmup.length);
  return { name, generate, times: [] as number[] };
});

for (let sample = 0; sample < samples; sample++) {
  const corpus = nextAddresses(count);
  // Rotate the starting library so each gets a turn first, on the same inputs.
  const start = sample % runs.length;
  const checksums = new Map<string, number>();
  for (const run of [...runs.slice(start), ...runs.slice(0, start)]) {
    const { ns, sum } = measure(run.generate, false, corpus, count);
    run.times.push(ns);
    checksums.set(run.name, sum);
  }
  assert.equal(checksums.get("blo"), checksums.get("blo/wasm"));
}

console.log(`Bun ${process.versions.bun} | ${cpus()[0].model}`);
console.log(`Median of ${samples} samples × ${count} fresh addresses, 128×128 icons`);
console.table(runs.map(({ name, times }) => {
  const ns = median(times);
  return {
    library: name,
    "µs/icon": (ns / 1000).toFixed(3),
    "icons/sec": Math.round(1e9 / ns),
  };
}));

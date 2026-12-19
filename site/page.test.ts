import assert from "node:assert/strict";
import { test } from "node:test";
import report from "../benchmark/browser/chrome-results.json";
import { version } from "../package.json";
import { renderPage } from "./page.ts";
import { finishTime, iconGoal } from "./shared.ts";

test("the header links to the current release and the comparison", async () => {
  const html = await renderPage();
  assert.ok(html.includes(`/releases/tag/v${version}"`));
  assert.match(html, /href="#comparison">[\d.]+[km]? icons\/s</);
  assert.ok(html.includes(`id="comparison"`));
  assert.doesNotMatch(html, /{{\w+}}|<!-- (rows|style) -->/);
});

test("the chart leads with both blo builds and projects Chrome timings", async () => {
  const html = await renderPage();
  const rows = [...html.matchAll(/data-library="([^"]+)" data-duration="([^"]+)"/g)];
  assert.deepEqual(rows.slice(0, 2).map((row) => row[1]), ["blo/wasm", "blo"]);
  assert.equal(rows.length, 5);
  for (const [index, [, name, duration]] of rows.entries()) {
    const result = report.results.find((item) => item.name === name);
    assert.ok(result && result.ops > 0);
    assert.equal(Number(duration), iconGoal / result.ops);
    if (index > 2) assert.ok(Number(duration) >= Number(rows[index - 1][2]));
  }
});

test("finish times round through minute boundaries", () => {
  assert.equal(finishTime(0.678), "0.68s");
  assert.equal(finishTime(60), "1m 0s");
  assert.equal(finishTime(119.6), "2m 0s");
});

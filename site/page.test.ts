import assert from "node:assert/strict";
import { test } from "node:test";
import report from "../benchmark/browser/chrome-results.json";
import { version } from "../package.json";
import { renderPage } from "./page.ts";
import { paintBlockie } from "./paint.ts";
import { finishTime, iconGoal } from "./shared.ts";

test("the header links to the current release and the comparison", async () => {
  const html = await renderPage();
  assert.ok(html.includes(`/releases/tag/v${version}"`));
  const blo = report.results.find(({ name }) => name === "blo");
  assert.ok(blo);
  const speed = Number(blo.ops.toPrecision(1)).toLocaleString("en-US", { notation: "compact" });
  assert.ok(html.includes(`href="#comparison">${speed.toLowerCase()} icons/s</a>`));
  assert.ok(html.includes(">783 bytes</a>"));
  assert.ok(html.includes(`id="comparison"`));
  assert.doesNotMatch(html, /{{\w+}}|<!-- (rows|style) -->/);
});

test("canvas runs mirror every four-pixel row without crossing tile edges", () => {
  const colors = ["hsl(0 50% 50%)", "hsl(120 50% 50%)", "hsl(240 50% 50%)"];
  const tile = new Array<string>(64);
  const ctx = {
    fillStyle: "",
    fillRect(x: number, y: number, width: number, height: number) {
      assert.ok(x >= 8 && x + width <= 16 && y >= 16 && y + height <= 24);
      for (let row = y; row < y + height; row++) {
        const start = (row - 16) * 8 + x - 8;
        tile.fill(this.fillStyle, start, start + width);
      }
    },
  };
  const color = (hue: number) => new Uint16Array([hue, 50, 50]);
  // Four pixels with three palette choices give 81 possible left halves.
  for (let pattern = 0; pattern < 3 ** 4; pattern += 8) {
    const pixels = new Uint8Array(32);
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 4; x++) {
        pixels[y * 4 + x] = Math.floor((pattern + y) / 3 ** x) % 3;
      }
    }
    tile.fill("");
    paintBlockie(ctx, [pixels, [color(0), color(120), color(240)]], 8, 16);
    for (let y = 0; y < 8; y++) {
      const left = Array.from(pixels.slice(y * 4, y * 4 + 4), (i) => colors[i]);
      assert.deepEqual(tile.slice(y * 8, y * 8 + 8), left.concat([...left].reverse()));
    }
  }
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

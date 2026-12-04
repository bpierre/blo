import { bloImage } from "blo";
import { createCanvas, loadImage } from "canvas";
import assert from "node:assert/strict";
import { canvasPolyfill } from "./canvas-polyfill.js";
import { iconSize, libraries } from "./libraries.js";

canvasPolyfill(globalThis);
const address = "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045";
const [pixels] = bloImage(address);
for (const [name, generate] of Object.entries(libraries)) {
  const uri = generate(address);
  if (uri.startsWith("data:image/svg+xml;base64,")) {
    const svg = atob(uri.slice(uri.indexOf(",") + 1));
    const tag = svg.match(/<svg\b[^>]*>/)?.[0] ?? "";
    assert.match(tag, new RegExp(`\\bwidth="${iconSize}"`), name);
    assert.match(tag, new RegExp(`\\bheight="${iconSize}"`), name);
    continue;
  }

  assert.ok(uri.startsWith("data:image/png;base64,"), name);
  const image = await loadImage(uri);
  assert.equal(image.width, iconSize, name);
  assert.equal(image.height, iconSize, name);
  const context = createCanvas(iconSize, iconSize).getContext("2d");
  context.drawImage(image, 0, 0);
  const { data } = context.getImageData(0, 0, iconSize, iconSize);
  const rgba = new Uint32Array(data.buffer, data.byteOffset, data.length / 4);
  const palette = new Map<number, number>();
  const scale = iconSize / 8;
  for (let y = 0; y < iconSize; y++) {
    for (let x = 0; x < iconSize; x++) {
      const col = Math.floor(x / scale);
      const index = pixels[Math.floor(y / scale) * 4 + Math.min(col, 7 - col)];
      const color = rgba[y * iconSize + x];
      if (!palette.has(index)) palette.set(index, color);
      assert.equal(color, palette.get(index), name);
    }
  }
  assert.equal(new Set(palette.values()).size, 3, name);
}
console.log("Passed adapter output dimensions and PNG pixel layout for all seven libraries.");

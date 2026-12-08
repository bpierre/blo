import type { Address } from "blo";
import { bloImage } from "blo/wasm";
import { addressSequence } from "./addresses.ts";
import { finishTime, iconGoal } from "./shared.ts";

type Rgb = [number, number, number];

function find<T extends Element>(
  selector: string,
  type: { new(): T; prototype: T },
  root: ParentNode = document,
): T {
  const element = root.querySelector(selector);
  if (!(element instanceof type)) throw new Error(`Missing ${selector}`);
  return element;
}

function context2d(
  canvas: HTMLCanvasElement,
  options?: CanvasRenderingContext2DSettings,
) {
  const context = canvas.getContext("2d", options);
  if (!context) throw new Error("Canvas 2D is not available");
  return context;
}

const nextAddresses = addressSequence(crypto.getRandomValues(new Uint32Array(1))[0]);
const addresses: Address[] = [];
const exampleAddress = find("#example-address", HTMLSpanElement);
exampleAddress.title = exampleAddress.textContent ?? "";

const managers = ["npm", "pnpm", "bun"];
const manager = find("#manager", HTMLButtonElement);
function cycleManager() {
  const index = (managers.indexOf(manager.textContent ?? "") + 1) % managers.length;
  const name = managers[index];
  const next = managers[(index + 1) % managers.length];
  manager.textContent = name;
  manager.title = "Switch to " + next;
  find("#install-verb", HTMLSpanElement).textContent = name === "npm"
    ? "install"
    : "add";
  find("#copy-install use", SVGUseElement).setAttribute("href", "#copy-glyph");
}
manager.addEventListener("click", cycleManager);

const copyTimers = new WeakMap<HTMLButtonElement, ReturnType<typeof setTimeout>>();
async function copyExample(button: HTMLButtonElement) {
  const code = find("code", HTMLElement, button.parentElement ?? document);
  await navigator.clipboard.writeText(code.textContent ?? "");
  const glyph = find("use", SVGUseElement, button);
  clearTimeout(copyTimers.get(button));
  glyph.setAttribute("href", "#copied-glyph");
  copyTimers.set(
    button,
    setTimeout(() => glyph.setAttribute("href", "#copy-glyph"), 800),
  );
}
for (const button of document.querySelectorAll(".usage .copy")) {
  if (button instanceof HTMLButtonElement) {
    button.addEventListener("click", () => copyExample(button));
  }
}

// The address is split into layout boxes, which selections serialize as line breaks:
// join everything, then restore the one real break after the import.
find(".usage-example", HTMLElement).addEventListener("copy", (event) => {
  event.preventDefault();
  const text = String(getSelection()).replace(/\s*\n\s*/g, "").replace(
    "from \"blo\"",
    "from \"blo\"\n",
  ).trim();
  event.clipboardData?.setData("text/plain", text);
});

const wall = find("#wall", HTMLCanvasElement);
const ctx = context2d(wall, { alpha: false });
let columns = 0;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const wallVeil = getComputedStyle(wall).getPropertyValue("--wall-veil");

function paintBlockie(
  ctx: CanvasRenderingContext2D,
  address: Address,
  left: number,
  top: number,
) {
  const [pixels, palette] = bloImage(address);
  for (const [index, [h, s, l]] of palette.entries()) {
    ctx.fillStyle = `hsl(${h} ${s}% ${l}%)`;
    if (index === 0) {
      ctx.fillRect(left, top, 8, 8);
      continue;
    }
    for (let i = 0; i < pixels.length; i++) {
      if (pixels[i] !== index) continue;
      const x = i % 4;
      const y = Math.floor(i / 4);
      ctx.fillRect(left + x, top + y, 1, 1);
      ctx.fillRect(left + 7 - x, top + y, 1, 1);
    }
  }
}

function drawTile(address: Address, tileIndex: number) {
  const left = tileIndex % columns * 8;
  const top = Math.floor(tileIndex / columns) * 8;
  addresses[tileIndex] = address;
  paintBlockie(ctx, address, left, top);
  if (tileIndex !== activeTile && !stopTimes.has(tileIndex)) {
    ctx.fillStyle = wallVeil;
    ctx.fillRect(left, top, 8, 8);
  }
}

// Wall tiles at three times the tiles printed on the chart bars.
const wallScale = 3;

function layoutWall() {
  const tileSize = rows[0].track.getBoundingClientRect().height * wallScale;
  const nextColumns = Math.ceil(innerWidth / tileSize);
  const lines = Math.ceil(innerHeight / tileSize);
  if (
    nextColumns === columns && lines * 8 === wall.height
    && wall.style.width === nextColumns * tileSize + "px"
  ) return;
  columns = nextColumns;
  if (addresses.length < columns * lines) {
    addresses.push(...nextAddresses(columns * lines - addresses.length));
  }
  addresses.length = columns * lines;
  wall.width = columns * 8;
  wall.height = lines * 8;
  wall.style.width = columns * tileSize + "px";
  activeTile = -1;
  stopTimes.clear();
  addresses.forEach(drawTile);
}

const hoverHoldMs = 800;
const stopTimes = new Map<number, number>();
let animationFrame: number | undefined;
let activeTile = -1;

function hoverTile(index: number) {
  if (index === activeTile) return;
  const previous = activeTile;
  if (previous >= 0) stopTimes.set(previous, performance.now() + hoverHoldMs);
  stopTimes.delete(index);
  activeTile = index;
  if (index >= 0) drawTile(addresses[index], index);
  updatePlayback();
}

function pointAtTile(event: PointerEvent) {
  const bounds = wall.getBoundingClientRect();
  const x = Math.floor((event.clientX - bounds.left) * columns / bounds.width);
  const y = Math.floor(
    (event.clientY - bounds.top) * (wall.height / 8) / bounds.height,
  );
  hoverTile(
    x >= 0 && x < columns && y >= 0 && y < wall.height / 8 ? y * columns + x : -1,
  );
}

const wallBackground = find(".wall-background", HTMLDivElement);
wallBackground.addEventListener("pointerover", pointAtTile);
wallBackground.addEventListener("pointermove", pointAtTile);
wallBackground.addEventListener("pointerleave", () => hoverTile(-1));

function finishTrail(index: number) {
  stopTimes.delete(index);
  drawTile(addresses[index], index);
}

function advanceWall() {
  animationFrame = undefined;
  const now = performance.now();
  if (activeTile >= 0) drawTile(nextAddresses(1)[0], activeTile);
  for (const [index, stopAt] of stopTimes) {
    if (now < stopAt) drawTile(nextAddresses(1)[0], index);
    else finishTrail(index);
  }
  updatePlayback();
}

function updatePlayback() {
  if (reducedMotion.matches || document.hidden) {
    if (animationFrame !== undefined) cancelAnimationFrame(animationFrame);
    animationFrame = undefined;
    for (const index of stopTimes.keys()) finishTrail(index);
  } else if (animationFrame === undefined && (activeTile >= 0 || stopTimes.size)) {
    animationFrame = requestAnimationFrame(advanceWall);
  }
}

const countFormat = new Intl.NumberFormat("en-US");
const markerFps = 60;
const printStepPx = 3; // Physical pixels between impressions on every bar.

interface Row {
  element: HTMLLIElement;
  track: HTMLDivElement;
  duration: number;
  count: HTMLDivElement;
  lastCount: number;
  score: HTMLDivElement;
  print: CanvasRenderingContext2D;
  lastX: number;
  lastSample: number;
}

const chart = find("#rows", HTMLOListElement);
// The build renders the rows, so the chart takes its full height before the script runs.
const rows = [...chart.children].map((row): Row => {
  if (!(row instanceof HTMLLIElement)) throw new Error("Unexpected chart row");
  const duration = Number(row.dataset.duration);
  return {
    element: row,
    track: find(".track", HTMLDivElement, row),
    duration,
    count: find(".count", HTMLDivElement, row),
    lastCount: 0,
    score: find(".score", HTMLDivElement, row),
    print: context2d(find(".print", HTMLCanvasElement, row)),
    lastX: 0,
    lastSample: -1,
  };
});
const lastFinish = Math.max(...rows.map(({ duration }) => duration));

const tileCanvas = document.createElement("canvas");
tileCanvas.width = tileCanvas.height = 8;
const tileContext = context2d(tileCanvas, { alpha: false });

function resizePrint(row: Row, bounds: { width: number; height: number }) {
  const { canvas } = row.print;
  const width = Math.round(bounds.width * devicePixelRatio);
  const height = Math.round(bounds.height * devicePixelRatio);
  if (!width || !height || (canvas.width === width && canvas.height === height)) {
    return;
  }
  canvas.width = width;
  canvas.height = height;
  row.print.imageSmoothingEnabled = false;
  const sample = row.lastSample;
  row.lastX = 0;
  row.lastSample = -1;
  if (sample >= 0) printProgress(row, row.lastCount / iconGoal, sample);
}

for (const row of rows) {
  resizePrint(row, row.track.getBoundingClientRect());
  const observer = new ResizeObserver(([entry]) =>
    resizePrint(row, entry.contentRect)
  );
  const box = "devicePixelContentBoxSize" in ResizeObserverEntry.prototype
    ? "device-pixel-content-box"
    : "content-box";
  observer.observe(row.track, { box });
}

function stamp(row: Row, sample: number, x: number) {
  const [address] = addressSequence(sample + 1)(1);
  paintBlockie(tileContext, address, 0, 0);
  const size = row.print.canvas.height;
  row.print.drawImage(tileCanvas, x, 0, size, size);
}

function printProgress(row: Row, progress: number, sample: number) {
  const { width, height } = row.print.canvas;
  const travel = width - height;
  const x = progress === 1
    ? travel
    : Math.floor(progress * travel / printStepPx) * printStepPx;
  if (x === row.lastX && sample === row.lastSample) return;
  // Fix the printed pattern by position, even when a frame spans several steps.
  for (let offset = row.lastX; offset < x; offset += printStepPx) {
    stamp(row, offset / printStepPx, offset);
  }
  stamp(row, sample, x);
  row.lastX = x;
  row.lastSample = sample;
}

function showProgress(seconds: number) {
  // Sample the projected work on a 60 Hz clock, even on higher-refresh displays.
  const markerSeconds = Math.floor(seconds * markerFps) / markerFps;
  for (const row of rows) {
    const progress = Math.min(1, seconds / row.duration);
    const generated = Math.floor(progress * iconGoal);
    if (generated !== row.lastCount) {
      row.count.textContent = countFormat.format(generated)
        + (generated === 1 ? " icon" : " icons");
      row.element.classList.toggle("finished", generated === iconGoal);
      row.lastCount = generated;
    }
    const time = finishTime(Math.min(seconds, row.duration));
    if (row.score.textContent !== time) row.score.textContent = time;
    const markerProgress = progress === 1 ? 1 : markerSeconds / row.duration;
    const sample = Math.floor(markerProgress * iconGoal);
    printProgress(row, progress, sample);
  }
}

let replayFrame = 0;
let startedAt: number | undefined;
let chartVisible = false;

function finishReplay() {
  cancelAnimationFrame(replayFrame);
  startedAt = undefined;
  showProgress(lastFinish);
}

function advanceReplay() {
  if (startedAt === undefined) return;
  const seconds = (performance.now() - startedAt) / 1000;
  if (seconds >= lastFinish) {
    finishReplay();
    return;
  }
  showProgress(seconds);
  if (chartVisible && !document.hidden) {
    replayFrame = requestAnimationFrame(advanceReplay);
  }
}

function replay() {
  cancelAnimationFrame(replayFrame);
  for (const row of rows) {
    row.print.clearRect(0, 0, row.print.canvas.width, row.print.canvas.height);
    row.lastX = 0;
    row.lastSample = -1;
  }
  startedAt = performance.now();
  advanceReplay();
}

const replayButton = find("#replay", HTMLButtonElement);
let firstView = true;
const chartObserver = new IntersectionObserver(([entry]) => {
  chartVisible = entry.isIntersecting;
  cancelAnimationFrame(replayFrame);
  if (!chartVisible || reducedMotion.matches) return;
  if (firstView) {
    firstView = false;
    replay();
  } else {
    advanceReplay();
  }
});
function applyMotionPreference() {
  if (reducedMotion.matches) {
    firstView = false;
    finishReplay();
  }
  replayButton.hidden = reducedMotion.matches;
  updatePlayback();
}
showProgress(0);
applyMotionPreference();
chartObserver.observe(chart);
replayButton.addEventListener("click", () => {
  firstView = false;
  replay();
});
document.addEventListener("visibilitychange", () => {
  cancelAnimationFrame(replayFrame);
  if (!document.hidden && chartVisible) advanceReplay();
});

layoutWall();
addEventListener("resize", layoutWall);
reducedMotion.addEventListener("change", applyMotionPreference);
document.addEventListener("visibilitychange", updatePlayback);

// The plus in the title is an identicon: a plus inside a new mirrored pattern and palette every frame.
const plusShape = ["0000", "0001", "0001", "0111", "0111", "0001", "0001", "0000"];
const plusSpotChance = 0.35;
const plusContext = context2d(find(".plus canvas", HTMLCanvasElement));
const titleColor = parseRgb(
  getComputedStyle(find("h1", HTMLHeadingElement)).backgroundColor,
);
let plusFrame = 0;

function parseRgb(color: string): Rgb {
  const [r = 0, g = 0, b = 0] = (color.match(/\d+/g) ?? []).map(Number);
  return [r, g, b];
}

function hslToRgb(h: number, s: number, l: number): Rgb {
  const a = s * Math.min(l, 1 - l);
  const channel = (n: number) => {
    const k = (n + h / 30) % 12;
    return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
  };
  return [channel(0), channel(8), channel(4)];
}

function luminance(rgb: Rgb) {
  const [r, g, b] = rgb.map((value) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: Rgb, b: Rgb) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

function randomColor() {
  return hslToRgb(
    Math.random() * 360,
    0.4 + Math.random() * 0.6,
    0.25 + Math.random() * 0.6,
  );
}

// Keep the plus readable on the square and the square visible on the title.
function randomPlusPalette(): [Rgb, Rgb, Rgb] {
  for (;;) {
    const background = randomColor();
    const cross = randomColor();
    const spots = randomColor();
    if (
      contrast(cross, background) >= 3 && contrast(spots, cross) >= 1.5
      && contrast(spots, background) >= 1.5
      && contrast(background, titleColor) >= 1.5
    ) {
      return [background, cross, spots];
    }
  }
}

function paintPattern(pattern: string[], palette: [Rgb, Rgb, Rgb]) {
  for (const [y, row] of pattern.entries()) {
    for (const [x, cell] of [...row].entries()) {
      plusContext.fillStyle = `rgb(${palette[Number(cell)].join(" ")})`;
      plusContext.fillRect(x, y, 1, 1);
      plusContext.fillRect(7 - x, y, 1, 1);
    }
  }
}

function paintPlus() {
  const pattern = plusShape.map((row) =>
    [...row].map((cell) => cell === "1" ? 1 : Math.random() < plusSpotChance ? 2 : 0)
      .join("")
  );
  paintPattern(pattern, randomPlusPalette());
}

const plusFps = 24;
let plusTick = -1;
function animatePlus(now: number) {
  const tick = Math.floor(now * plusFps / 1000);
  if (tick !== plusTick) {
    plusTick = tick;
    paintPlus();
  }
  plusFrame = requestAnimationFrame(animatePlus);
}

function updatePlus() {
  cancelAnimationFrame(plusFrame);
  if (!reducedMotion.matches && !document.hidden) {
    plusFrame = requestAnimationFrame(animatePlus);
  }
}

paintPlus();
updatePlus();
reducedMotion.addEventListener("change", updatePlus);
document.addEventListener("visibilitychange", updatePlus);

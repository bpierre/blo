import { readFile } from "node:fs/promises";
import report from "../benchmark/browser/chrome-results.json";
import { version } from "../package.json";
import { finishTime, iconGoal } from "./shared.ts";

// Libraries shown in the chart, with the image format each one produces.
const formats: Record<string, string> = {
  "blo": "SVG",
  "blo/wasm": "SVG",
  "blockies-react-svg": "SVG",
  "ethereum-blockies-base64": "PNG",
  "react-blockies": "Canvas",
};

function escapeHtml(text: string) {
  return text.replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`);
}

function renderRows() {
  return report.results
    .filter(({ name }) => name in formats)
    // blo leads with its WebAssembly build, then its JS build, then the rest by speed.
    .sort((a, b) =>
      Number(b.name === "blo/wasm") - Number(a.name === "blo/wasm")
      || Number(b.name === "blo") - Number(a.name === "blo")
      || b.ops - a.ops
    )
    .map(({ name, ops }) => {
      const duration = iconGoal / ops;
      return `<li data-library="${
        escapeHtml(name)
      }" data-duration="${duration}"><div class="library"><b>${
        escapeHtml(name)
      }</b><small>${
        escapeHtml(formats[name])
      }</small></div><div class="track" aria-hidden="true"><canvas class="print"></canvas></div><div class="score"><svg class="done" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><use href="#copied-glyph"/></svg>${
        finishTime(duration)
      }</div><div class="count">0 icons in ${finishTime(0)}</div></li>`;
    })
    .join("\n          ");
}

export async function renderPage() {
  const template = await readFile(new URL("./index.html", import.meta.url), "utf8");
  const blo = report.results.find(({ name }) => name === "blo");
  if (!blo) throw new Error("Missing blo benchmark result");
  const speed = new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumSignificantDigits: 1,
  }).format(blo.ops).toLowerCase();
  return template
    .replaceAll("{{version}}", version)
    .replace("{{speed}}", speed)
    .replace("<!-- rows -->", renderRows())
    .replace(
      "<!-- style -->",
      await readFile(new URL("./style.css", import.meta.url), "utf8"),
    );
}

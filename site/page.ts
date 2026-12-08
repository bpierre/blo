import { readFile } from "node:fs/promises";
import report from "../benchmark/browser/chrome-results.json";
import { version } from "../package.json";
import { finishTime, iconGoal } from "./shared.ts";

// Libraries shown in the chart, with the image format each one produces.
const formats: Record<string, string> = {
  "blo/wasm": "SVG",
  "blo": "SVG",
  "blockies-react-svg": "SVG",
  "ethereum-blockies-base64": "PNG",
  "react-blockies": "Canvas → PNG",
};

function escapeHtml(text: string) {
  return text.replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`);
}

function renderRows() {
  return report.results
    .filter(({ name }) => name in formats)
    .sort((a, b) => b.ops - a.ops)
    .map(({ name, ops }) => {
      const duration = iconGoal / ops;
      return `<li data-library="${
        escapeHtml(name)
      }" data-duration="${duration}"><div class="library"><b>${
        escapeHtml(name)
      }</b><small>${
        escapeHtml(formats[name])
      }</small></div><div class="track" aria-hidden="true"><span class="eta">${
        finishTime(duration)
      }</span><canvas class="print" height="8"></canvas></div><div class="score">${
        finishTime(0)
      }</div><div class="count">0 icons</div></li>`;
    })
    .join("\n          ");
}

export async function renderPage() {
  const template = await readFile(new URL("./index.html", import.meta.url), "utf8");
  return template
    .replaceAll("{{version}}", version)
    .replace("<!-- rows -->", renderRows())
    .replace(
      "<!-- style -->",
      await readFile(new URL("./style.css", import.meta.url), "utf8"),
    );
}

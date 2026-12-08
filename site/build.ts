import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { renderPage } from "./page.ts";

const directory = import.meta.dir;
const out = join(directory, "dist");

await rm(out, { recursive: true, force: true });
await mkdir(out);
const build = await Bun.build({
  entrypoints: [join(directory, "app.ts")],
  outdir: out,
  minify: true,
  target: "browser",
});
if (!build.success) throw new AggregateError(build.logs, "Build failed");
await writeFile(join(out, "index.html"), await renderPage());
await cp(join(directory, "favicon.svg"), join(out, "favicon.svg"));
await cp(join(directory, "fonts"), join(out, "fonts"), { recursive: true });
console.log(`blo site → ${out}`);

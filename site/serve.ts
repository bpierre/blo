import { join, resolve, sep } from "node:path";
import { renderPage } from "./page.ts";

const directory = import.meta.dir;

const server = Bun.serve({
  hostname: "127.0.0.1",
  port: Number(process.env.BLO_SITE_PORT ?? 5175),
  async fetch(request) {
    const { pathname } = new URL(request.url);
    // Render and bundle on every request, so edits show up on reload.
    if (pathname === "/" || pathname === "/index.html") {
      return new Response(await renderPage(), {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
    if (pathname === "/app.js") {
      const build = await Bun.build({
        entrypoints: [join(directory, "app.ts")],
        minify: true,
        target: "browser",
      });
      if (!build.success) {
        return new Response(build.logs.join("\n"), { status: 500 });
      }
      return new Response(build.outputs[0], {
        headers: { "content-type": "text/javascript" },
      });
    }
    const path = resolve(directory, "." + pathname);
    const file = Bun.file(path);
    if (!path.startsWith(directory + sep) || !(await file.exists())) {
      return new Response("Not found", { status: 404 });
    }
    return new Response(file);
  },
});
console.log(`blo site → ${server.url}`);

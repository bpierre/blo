import { join } from "node:path";
import { build } from "vite";

await build({
  // Keep the benchmark separate from the package build and its dist directory.
  configFile: false,
  root: import.meta.dirname,
  publicDir: false,
  build: {
    target: "es2021",
    rolldownOptions: {
      input: join(import.meta.dirname, "app.ts"),
      output: {
        entryFileNames: "app.js",
        comments: { legal: true },
      },
    },
  },
});

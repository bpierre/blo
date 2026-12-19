import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ mode }) => ({
  build: {
    target: "es2021",
    outDir: "dist",
    sourcemap: mode === "production" || "inline",
  },
  plugins: [react()],
}));

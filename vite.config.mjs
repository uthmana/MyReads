import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // GitHub Pages serves the site from /MyReads/. Vercel serves it from the root (see vercel.json)
  base: "/MyReads/",
  plugins: [react()],
  build: { outDir: "build" },
  test: { environment: "jsdom", globals: true },
});

import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // GitHub Pages serves this repository from /MyReads/
  base: "/MyReads/",
  plugins: [react()],
  build: { outDir: "build" },
  test: { environment: "jsdom", globals: true },
});

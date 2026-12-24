import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Netlify serves the site from the root, GitHub Pages from /MyReads/
  base: process.env.NETLIFY ? "/" : "/MyReads/",
  plugins: [react()],
  build: { outDir: "build" },
  test: { environment: "jsdom", globals: true },
});

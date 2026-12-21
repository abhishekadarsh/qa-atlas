import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import process from "node:process";

export default defineConfig({
  // GitHub Pages serves this project from /qa-atlas; local development and E2E use /.
  base: process.env.GITHUB_PAGES === "true" ? "/qa-atlas/" : "/",
  plugins: [react()],
  test: {
    environment: "jsdom",
    exclude: ["tests/e2e/**", "node_modules/**"],
    setupFiles: "./src/test/setup.ts",
    css: true
  }
});

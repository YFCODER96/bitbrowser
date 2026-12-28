import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],
  format: "esm",
  outDir: "dist",
  dts: true,
  sourcemap: true,
  clean: true,
  platform: "node",
  target: "es2020",
  outExtensions: () => ({ js: ".js", dts: ".d.ts" }),
});

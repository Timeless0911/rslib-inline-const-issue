import { defineConfig } from "@rslib/core";

export default defineConfig({
  lib: [
    {
      format: "esm",
      source: {
        entry: {
          index1: "src/index1.ts",
        },
      },
    },
    {
      format: "cjs",
      source: {
        entry: {
          index2: "src/index2.ts",
        },
      },
    },
  ],
});

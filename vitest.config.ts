import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["test/**/*.test.ts"],
    coverage: {
      provider: "istanbul",
      reporter: ["json"],
      include: ["src/**/*.ts"],
    },
  },
});

import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    testTimeout: 20_000,
    coverage: {
      provider: "v8",
      include: ["src/**/*.{js,ts}"],
      exclude: ["**/*.test.*", "**/*.d.ts"],
      thresholds: { lines: 64, branches: 73, functions: 60, statements: 66 },
    },
  },
});

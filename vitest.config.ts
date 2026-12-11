import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    testTimeout: 20_000,
    coverage: {
      provider: "v8",
      include: ["src/**/*.{js,ts}"],
      exclude: ["**/*.test.*", "**/*.d.ts"],
      thresholds: { lines: 96, branches: 96, functions: 91, statements: 97 },
    },
  },
});

import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const path = (relative: string) =>
  fileURLToPath(new URL(relative, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@": path("./src"),
      // Next.js provides this at build time. It has nothing to do in tests.
      "server-only": path("./tests/empty.ts"),
    },
  },
  test: { include: ["tests/**/*.test.ts"] },
});

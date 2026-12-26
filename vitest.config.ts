import { defineConfig } from "vitest/config";

// Its own config, so one in a parent folder is never picked up.
export default defineConfig({ test: { include: ["test/**/*.test.ts", "web/test/**/*.test.ts"] } });

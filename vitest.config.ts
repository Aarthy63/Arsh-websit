import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./client/test/setup.ts"],
    include: ["client/**/*.{test,spec}.{ts,tsx}"],
  },
  resolve: {
    alias: [
      {
        find: /^@\/admin(\/.*)?$/,
        replacement: `${path.resolve(__dirname, "admin")}$1`,
      },
      {
        find: /^@\//,
        replacement: `${path.resolve(__dirname, "client")}/`,
      },
    ],
  },
});

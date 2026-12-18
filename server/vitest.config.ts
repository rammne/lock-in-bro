import { configDefaults, defineConfig } from "vitest/config";
import { loadEnv } from "vite";

// `vitest run` uses mode "test" -> loads server/.env.test (D-078: separate Supabase test project).
export default defineConfig(({ mode }) => ({
  test: {
    env: loadEnv(mode, process.cwd(), ""),
    exclude: [...configDefaults.exclude, "dist/**"], // compiled copies of old tests live in dist/
    testTimeout: 20000, // real network calls to Supabase
    fileParallelism: false, // test files share one test DB
  },
}));

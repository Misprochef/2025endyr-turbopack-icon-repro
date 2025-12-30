import type { NextConfig } from "next";

const testDistDir =
  process.env.NODE_ENV === "test"
    ? process.env.NEXT_TEST_DIST_DIR?.trim()
    : undefined;

const isTestEnv = process.env.NODE_ENV === "test";

const nextConfig: NextConfig = {
  ...(testDistDir ? { distDir: testDistDir } : {}),
  turbopack: {
    root: process.cwd(),
  },
  ...(isTestEnv ? {} : { output: "standalone" }),
};

export default nextConfig;

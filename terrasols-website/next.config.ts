import type { NextConfig } from "next";
import path from "path";

const staticExport = process.env.STATIC_EXPORT === "true";

const nextConfig: NextConfig = {
  ...(staticExport ? { output: "export" as const } : {}),
  images: { unoptimized: staticExport },
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;

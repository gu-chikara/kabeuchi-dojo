import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/kabeuchi-dojo",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;

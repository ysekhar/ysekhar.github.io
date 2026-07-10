import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(process.cwd()),
  },
  devIndicators: false,
  async redirects() {
    return [
      {
        source: "/writing",
        destination: "/writings",
        permanent: true,
      },
      {
        source: "/blog",
        destination: "/writings",
        permanent: true,
      },
      {
        source: "/blog/:slug",
        destination: "/writings/:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

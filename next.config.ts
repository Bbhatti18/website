import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The project sits under the home directory, where a stray lockfile
  // can confuse the default root. Pin it explicitly.
  turbopack: {
    root: __dirname,
  },
  images: {
    // Local SVG placeholder photography is served through next/image.
    dangerouslyAllowSVG: true,
    contentDispositionType: "inline",
  },
};

export default nextConfig;

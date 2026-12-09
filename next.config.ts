import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    localPatterns: [
      {
        pathname: "/api/public/portfolio-images/**",
        search: "",
      },
    ],
  },
  outputFileTracingIncludes: {
    "/**": [
      "./public/**/*",
      "./node_modules/sharp/**/*",
      "./node_modules/@img/sharp-*/**/*",
      "./node_modules/@img/sharp-libvips-*/**/*",
    ],
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Landing 100% estática: `npm run build` genera la carpeta /out
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

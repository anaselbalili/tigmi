import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The shop used to live at /product-pages.
      { source: "/product-pages", destination: "/boutique", permanent: true },
    ];
  },
};

export default nextConfig;

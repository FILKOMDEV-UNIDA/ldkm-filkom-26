import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/barang-bawaan",
        destination: "/perlengkapan",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

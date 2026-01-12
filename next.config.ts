import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export', // Enable static export for drag & drop deployment
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
    unoptimized: true, // Required for static export
  },
  // Enable React strict mode for better development
  reactStrictMode: true,
  // Optimize package imports
  experimental: {
    optimizePackageImports: ['three', 'lucide-react'],
  },
};

export default nextConfig;

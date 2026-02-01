import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'dummyjson.com',
        port: '',
        pathname: '/**', // Allows any path under the domain
      },
      {
        protocol: 'https',
        hostname: 'cdn.dummyjson.com', // DummyJSON often uses a CDN
        port: '',
        pathname: '/**',
      },
    ],
  }
};

export default nextConfig;

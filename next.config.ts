import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https'
        ,
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        async_hooks: false,
      }
    }
    return config
  },
  // Add experimental settings for allowedDevOrigins and Turbopack
  experimental: {
    // This is required to allow requests from the development environment (cloud workstation)
    allowedDevOrigins: ["*.cloudworkstations.dev"],
  },
  // Add specific Turbopack configuration to resolve the 'async_hooks' issue
  turbo: {
    resolve: {
      fallback: {
        async_hooks: false,
      },
    },
  },
};

export default nextConfig;

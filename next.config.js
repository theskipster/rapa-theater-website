/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    domains: ['static.wixstatic.com', 'images.wixstatic.com'],
    unoptimized: true,
  },
  // Disable static generation for Wix integration
  experimental: {
    forceSwcTransforms: true,
  },
  // Use standalone output for deployment compatibility
  output: 'standalone',
  // Custom webpack config to handle problematic dependencies
  webpack: (config, { isServer }) => {
    if (isServer) {
      // Skip problematic modules during server-side rendering
      config.externals = config.externals || [];
      config.externals.push({
        '@wix/ricos': 'commonjs @wix/ricos'
      });
    }
    return config;
  },
}

module.exports = nextConfig

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: [
      'res.cloudinary.com',
      'influmojo-staging.s3.ap-south-1.amazonaws.com',
      'lh3.googleusercontent.com',
      'platform-lookaside.fbsbx.com',
      'images.unsplash.com',
    ],
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    // optimizeCss: true, // Disabled due to missing critters module
  },
  webpack: (config) => {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      net: false,
      tls: false,
    };
    return config;
  },
};

module.exports = nextConfig;


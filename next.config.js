/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // GSAP animations and drag loops are cleaner with false in dev
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;

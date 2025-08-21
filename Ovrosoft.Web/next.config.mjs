/** @type {import('next').NextConfig} */
const nextConfig = {
    async rewrites() {
    return [
      {
        source: '/about-us',
        destination: '/about',
      }
    ];
  },
};

export default nextConfig;

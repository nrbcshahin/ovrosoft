/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        formats: ['image/webp'],
        remotePatterns: [
          {
            hostname: 'tailwindui.com'
          },
        ],
      },
};

export default nextConfig;

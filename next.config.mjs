/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        // MockAPI rasmlari uchun ham ruxsat berish
        protocol: 'https',
        hostname: '69e66657ce4e908a155f7a14.mockapi.io',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
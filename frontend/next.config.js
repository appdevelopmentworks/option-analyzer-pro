/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  
  // 環境変数の検証
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
    NEXT_PUBLIC_VERSION: process.env.NEXT_PUBLIC_VERSION,
  },
  
  // 画像最適化
  images: {
    domains: [],
  },
}

module.exports = nextConfig

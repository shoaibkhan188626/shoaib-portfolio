/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/shoaib-portfolio',
  assetPrefix: '/shoaib-portfolio',
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;

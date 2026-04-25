/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,

  // SEO and Performance optimizations
  compress: true,
  poweredByHeader: false,
  generateEtags: true,

  // Note: headers and redirects don't work with static export
  // These should be configured at the server/CDN level
};

export default nextConfig;

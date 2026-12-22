/** @type {import('next').NextConfig} */
const nextConfig = {
  // StringTune mutates the DOM (split text, classes, CSS vars) outside React. StrictMode's
  // dev-only double mount would initialise canvases/observers twice, so it is disabled.
  reactStrictMode: false,
  poweredByHeader: false,
  devIndicators: false,
  images: { unoptimized: true },
  // Files in /public are otherwise re-checked on every visit. One day fresh, then refreshed in the background.
  async headers() {
    const cache = [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }];
    return ['images', 'models', 'videos', 'fonts', 'fav'].map((dir) => ({ source: `/${dir}/:path*`, headers: cache }));
  },
  // Routes were renamed to the Marquis Manor information architecture; keep the old paths working.
  async redirects() {
    return [
      { source: '/places', destination: '/collections', permanent: true },
      { source: '/objects', destination: '/furniture', permanent: true },
      { source: '/people', destination: '/team', permanent: true },
      { source: '/imagine-possible-policy', destination: '/privacy-policy', permanent: true },
      // Paths used by themarquismanor.com
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/company', destination: '/about', permanent: true },
    ];
  },
};
export default nextConfig;

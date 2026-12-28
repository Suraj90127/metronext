/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  // There are no user accounts; old /login links go to the route finder.
  async redirects() {
    return [
      { source: '/login', destination: '/route-planner', permanent: true },
      { source: '/tourist-info', destination: '/places', permanent: true },
      // Old URL Google still has (crawled July 2026, now 404).
      { source: '/places/humayun-tomb', destination: '/places/humayuns-tomb', permanent: true },
    ];
  },
};

export default nextConfig;

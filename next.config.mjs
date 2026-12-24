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
    ];
  },
};

export default nextConfig;

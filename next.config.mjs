const PRIVATE_PATHS = [
  '/payment',
  '/dashboard',
  '/admin',
  '/attendance',
  '/courses',
  '/enrollment-requests',
  '/events',
  '/excuse-requests',
  '/gradebook',
  '/grades',
  '/meals',
  '/my-attendance',
  '/my-courses',
  '/my-events',
  '/notifications',
  '/profile',
  '/reservations',
  '/schedule',
  '/settings',
  '/take-course',
  '/users',
  '/wallet',
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  output: 'standalone',
  // Keep signed-in pages out of search results. They must not be blocked in robots.txt,
  // otherwise crawlers never see this header.
  async headers() {
    return PRIVATE_PATHS.map((path) => ({
      source: `${path}/:rest*`,
      headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
    }));
  },
};

export default nextConfig;

import type { NextConfig } from "next";

// Icons, logos and the app manifest rarely change. Without this, browsers
// re-ask Vercel for them on every page load (Vercel's default for /public
// files is "max-age=0, must-revalidate"), costing CDN requests. One day in
// the browser, one week at Vercel's edge. sw.js is deliberately left out so
// app updates still reach phones immediately.
const LONG_CACHE = "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400";

const nextConfig: NextConfig = {
  async headers() {
    return [
      { source: "/icons/:path*", headers: [{ key: "Cache-Control", value: LONG_CACHE }] },
      { source: "/manifest.json", headers: [{ key: "Cache-Control", value: LONG_CACHE }] },
      { source: "/:file(logo[^/]*\\.(?:png|webp|svg|jpg))", headers: [{ key: "Cache-Control", value: LONG_CACHE }] },
      { source: "/favicon.ico", headers: [{ key: "Cache-Control", value: LONG_CACHE }] },
    ];
  },
  // Old marketing pages (stale prices and "register interest" forms) now
  // point at the live store, so old links in videos/posts keep working.
  async redirects() {
    return [
      // One address for Google: the old vercel.app URL and the bare domain
      // permanently redirect to www.ukpscdecoded.in (same path). /api/* is
      // left alone so the CMS login (public/admin/config.yml base_url) keeps working.
      ...["ukpscdecoded.vercel.app", "ukpscdecoded.in"].map((host) => ({
        source: "/:path((?!api/).*)",
        has: [{ type: "host" as const, value: host }],
        destination: "https://www.ukpscdecoded.in/:path",
        permanent: true,
      })),
      { source: "/paid-courses", destination: "/courses", permanent: true },
      { source: "/individual", destination: "/solo-packs", permanent: true },
      { source: "/subject-packs", destination: "/solo-packs", permanent: true },
      { source: "/paid-course", destination: "/courses/crash-course", permanent: true },
    ];
  },
};

export default nextConfig;

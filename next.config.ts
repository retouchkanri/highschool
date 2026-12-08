import type { NextConfig } from "next";

/**
 * Old romanized-Japanese page slugs → current English slugs.
 * These URLs are indexed by search engines and linked from other sites,
 * so they permanently redirect (308) instead of returning 404.
 */
const renamedPages: Record<string, string> = {
  "/tokucho": "/features",
  "/boshu": "/admissions",
  "/gaiyo": "/about",
  "/kyumuin": "/stable-staff",
  "/bokujo": "/racehorse-farm",
  "/bajutsu": "/equestrian",
  "/intaiba": "/retired-horses",
  "/shingaku": "/higher-education",
  "/qa": "/faq",
  "/camp": "/jockey-camp",
  "/support": "/school-refusal-support",
};

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  redirects() {
    return Object.entries(renamedPages).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;

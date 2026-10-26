import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const pages: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/tokucho", priority: 0.9 },
  { path: "/course", priority: 0.9 },
  { path: "/boshu", priority: 0.9 },
  { path: "/opencampus", priority: 0.9 },
  { path: "/kyumuin", priority: 0.8 },
  { path: "/jockey", priority: 0.8 },
  { path: "/camp", priority: 0.8 },
  { path: "/bokujo", priority: 0.8 },
  { path: "/bajutsu", priority: 0.8 },
  { path: "/intaiba", priority: 0.8 },
  { path: "/shingaku", priority: 0.8 },
  { path: "/support", priority: 0.8 },
  { path: "/gaiyo", priority: 0.7 },
  { path: "/qa", priority: 0.7 },
  { path: "/news", priority: 0.6 },
  { path: "/contact", priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.map(({ path, priority }) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: path === "/news" ? "weekly" : "monthly",
    priority,
  }));
}

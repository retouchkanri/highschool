import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const pages: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/features", priority: 0.9 },
  { path: "/course", priority: 0.9 },
  { path: "/admissions", priority: 0.9 },
  { path: "/opencampus", priority: 0.9 },
  { path: "/stable-staff", priority: 0.8 },
  { path: "/jockey", priority: 0.8 },
  { path: "/jockey-camp", priority: 0.8 },
  { path: "/racehorse-farm", priority: 0.8 },
  { path: "/equestrian", priority: 0.8 },
  { path: "/retired-horses", priority: 0.8 },
  { path: "/higher-education", priority: 0.8 },
  { path: "/school-refusal-support", priority: 0.8 },
  { path: "/about", priority: 0.7 },
  { path: "/faq", priority: 0.7 },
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

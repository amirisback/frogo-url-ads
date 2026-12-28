import type { MetadataRoute } from "next";
import { absoluteUrl, ogImageUrl } from "@/lib/seo";

export const dynamic = "force-static";

const STATIC_ROUTES = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/docs/", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/formats/", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/platforms/", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/privacy/", priority: 0.7, changeFrequency: "monthly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-28T00:00:00.000Z");

  return STATIC_ROUTES.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    images: [ogImageUrl(route.path)],
  }));
}

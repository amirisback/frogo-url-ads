import type { MetadataRoute } from "next";
import { withBasePath } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Frogo URL Ads",
    short_name: "FrogoAds",
    description:
      "SDK iklan interstitial berbasis URL tanpa pelacakan untuk Android, iOS, dan Unity.",
    start_url: withBasePath("/"),
    lang: "id",
    display: "standalone",
    background_color: "#fbfdfb",
    theme_color: "#0d4a3b",
    icons: [
      {
        src: withBasePath("/icon-192x192.png"),
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: withBasePath("/icon-512x512.png"),
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: withBasePath("/icon-192x192.svg"),
        sizes: "192x192",
        type: "image/svg+xml",
      },
      {
        src: withBasePath("/icon-512x512.svg"),
        sizes: "512x512",
        type: "image/svg+xml",
      },
    ],
  };
}

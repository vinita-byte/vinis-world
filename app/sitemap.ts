import type { MetadataRoute } from "next";
import { channels } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/work", "/credits", "/site-map", ...channels.map((c) => `/channels/${c.slug}`)];
  return paths.map((p) => ({ url: `${SITE_URL}${p}` }));
}

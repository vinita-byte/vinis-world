import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Everyone is welcome, AI crawlers included. The named agents are listed so the intent is explicit.
export default function robots(): MetadataRoute.Robots {
  const ai = ["GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended", "OAI-SearchBot", "CCBot"];
  return {
    rules: [{ userAgent: "*", allow: "/" }, ...ai.map((userAgent) => ({ userAgent, allow: "/" }))],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

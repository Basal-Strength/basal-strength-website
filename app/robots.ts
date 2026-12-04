import type { MetadataRoute } from "next";
import { REVIEW } from "@/lib/launch";
import { SITE_URL } from "@/lib/seo";

// The crawlers the AI assistants use to read and cite a site. Each is named
// so that a later general rule cannot shut them out by accident.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
];

export default function robots(): MetadataRoute.Robots {
  // The review copy is not for indexing.
  if (REVIEW) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_CRAWLERS, allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // /*?_rsc= = precargas internas de Next.js: Google gastaba ahí el rastreo y no llegaba a los servicios
        disallow: ["/api/", "/admin/", "/*?_rsc="],
      },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-Web",
          "Claude-SearchBot",
          "anthropic-ai",
          "PerplexityBot",
          "Perplexity-User",
          "Google-Extended",
          "Applebot",
          "Applebot-Extended",
          "DuckAssistBot",
          "Amazonbot",
          "Meta-ExternalAgent",
          "Meta-ExternalFetcher",
          "YouBot",
          "cohere-ai",
          "Diffbot",
          "Bingbot",
        ],
        allow: "/",
        // /*?_rsc= = precargas internas de Next.js: Google gastaba ahí el rastreo y no llegaba a los servicios
        disallow: ["/api/", "/admin/", "/*?_rsc="],
      },
      {
        userAgent: ["CCBot"],
        disallow: "/",
      },
    ],
    sitemap: `${SITE_CONFIG.baseUrl}/sitemap.xml`,
  };
}

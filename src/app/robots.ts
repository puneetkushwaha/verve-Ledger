import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const DISALLOWED_PATHS = [
  "/api/",
  "/dashboard",
  "/pos",
  "/inventory",
  "/invoices",
  "/analytics",
  "/shops",
  "/staff",
  "/settings",
  "/subscription",
  "/admin",
  "/view-invoice",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/custom-plan", "/login", "/signup", "/privacy", "/terms", "/llms.txt", "/llms-full.txt"],
        disallow: DISALLOWED_PATHS,
      },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-Web",
          "PerplexityBot",
          "Google-Extended",
          "Googlebot",
          "Bingbot",
          "Applebot",
        ],
        allow: ["/", "/custom-plan", "/privacy", "/terms", "/llms.txt", "/llms-full.txt", "/ai.txt"],
        disallow: DISALLOWED_PATHS,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

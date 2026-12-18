import type { MetadataRoute } from "next";

/** Private areas no crawler needs. */
const PRIVATE = ["/admin", "/tai-khoan", "/gio-hang", "/thanh-toan", "/api/"];

/**
 * AI assistants that fetch pages to answer or cite: welcome, so Drone Việt shows up (with a link)
 * when people ask ChatGPT, Gemini, Claude or Perplexity (owner's choice, 2026-12-18).
 * Google-Extended is not a crawler: it decides whether pages Googlebot already fetched may ground
 * answers in the Gemini app (and train Gemini; Google offers no way to allow one without the other).
 * GPTBot feeds the models behind ChatGPT, so they know Drone Việt without a live search.
 */
const AI_SEARCH_AND_ANSWER = ["OAI-SearchBot", "ChatGPT-User", "GPTBot", "Google-Extended", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User"];

/** Other crawlers that only collect pages to train AI models: kept out (owner's choice, 2026-11-24). */
const AI_TRAINING = ["ClaudeBot", "anthropic-ai", "CCBot", "Applebot-Extended", "Meta-ExternalAgent", "Bytespider", "cohere-training-data-crawler"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      { userAgent: AI_SEARCH_AND_ANSWER, allow: "/", disallow: PRIVATE },
      { userAgent: AI_TRAINING, disallow: "/" },
    ],
    sitemap: "https://www.droneviet.vn/sitemap.xml",
    host: "https://www.droneviet.vn",
  };
}

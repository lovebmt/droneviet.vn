import type { Metadata } from "next";
import { levelLabels } from "@/components/catalog/product-tile";
import { formatVnd } from "@/lib/format";
import { absolute, SITE_NAME } from "./site";

type OpenGraph = NonNullable<Metadata["openGraph"]>;
type Lang = "vi" | "en";
type Title = string | { absolute: string };

/** Google shows about 60 characters of a title; past that the " | Drone Việt" suffix only gets cut. */
const TITLE_MAX = 60;
const SUFFIX = ` | ${SITE_NAME}`;

/** An article's <title>: the headline with the site name, or the headline alone when that would be too long. */
export function articleTitle(headline: string): Title {
  return headline.length + SUFFIX.length > TITLE_MAX ? { absolute: headline } : headline;
}

/**
 * Metadata for a public page: title, description, an absolute canonical, hreflang when the page
 * has a translation, and Open Graph on the same address (og:url).
 */
export function pageMeta({ title, description, path, lang = "vi", translation, images, type, publishedTime }: { title: Title; description?: string; path: string; lang?: Lang; translation?: string; images?: string[]; type?: "website" | "article"; publishedTime?: string }): Metadata {
  const vi = lang === "vi" ? path : translation;
  const languages = translation && vi ? { vi: absolute(vi), en: absolute(lang === "en" ? path : translation), "x-default": absolute(vi) } : undefined;
  return {
    title,
    ...(description ? { description } : {}),
    alternates: { canonical: absolute(path), ...(languages ? { languages } : {}) },
    openGraph: openGraphFor({ title: typeof title === "string" ? title : title.absolute, description, path, images, type, publishedTime, lang }),
  };
}

/**
 * Open Graph for a page that sets its own (Next replaces the layout's openGraph rather than merging),
 * so it keeps the site name, locale and an absolute URL.
 */
export function openGraphFor({ title, description, path, images, type = "website", publishedTime, lang = "vi" }: { title: string; description?: string; path: string; images?: string[]; type?: "website" | "article"; publishedTime?: string; lang?: Lang }): OpenGraph {
  return {
    title,
    ...(description ? { description } : {}),
    url: absolute(path),
    siteName: SITE_NAME,
    locale: lang === "en" ? "en_US" : "vi_VN",
    type,
    ...(images?.length ? { images } : {}),
    ...(type === "article" && publishedTime ? { publishedTime } : {}),
  } as OpenGraph;
}

/**
 * Meta description for a product: the owner's SEO text, else the summary, lengthened with the
 * level and price (or quote) when the summary alone is too short for search results.
 */
export function productDescription(product: { kind: string; summary: string; seoDescription: string | null; levels: string[]; fromPriceVnd: number | null; variants: Array<{ priceVnd: number }> }): string {
  const base = (product.seoDescription ?? product.summary).trim();
  if (product.seoDescription || base.length >= 110) return base;
  const parts = [base.replace(/\.?$/, ".")];
  if (product.levels.length) parts.push(`Dành cho ${levelLabels(product.levels)}.`);
  const price = product.variants[0]?.priceVnd ?? product.fromPriceVnd;
  if (product.kind === "combo") parts.push("Nhận báo giá theo quy mô lớp.");
  else if (price) parts.push(`Giá ${formatVnd(price)}, giao hàng toàn quốc.`);
  return parts.join(" ");
}

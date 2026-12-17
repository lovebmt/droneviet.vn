import type { Metadata } from "next";
import { levelLabels } from "@/components/catalog/product-tile";
import { formatVnd } from "@/lib/format";
import { absolute, SITE_NAME } from "./site";

type OpenGraph = NonNullable<Metadata["openGraph"]>;

/**
 * Open Graph for a page that sets its own (Next replaces the layout's openGraph rather than merging),
 * so it keeps the site name, locale and an absolute URL.
 */
export function openGraphFor({ title, description, path, images, type = "website", publishedTime }: { title: string; description?: string; path: string; images?: string[]; type?: "website" | "article"; publishedTime?: string }): OpenGraph {
  return {
    title,
    ...(description ? { description } : {}),
    url: absolute(path),
    siteName: SITE_NAME,
    locale: "vi_VN",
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

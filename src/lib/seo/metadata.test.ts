import { describe, expect, it } from "vitest";
import { productDescription } from "./metadata";

const base = { kind: "drone", summary: "Camera, telemetry và dataset cho dự án AI/IoT.", seoDescription: null, levels: ["thpt", "dai-hoc"], fromPriceVnd: null, variants: [{ priceVnd: 35_900_000 }] };

describe("productDescription", () => {
  it("lengthens a short summary with the levels and the price", () => {
    const text = productDescription(base);
    expect(text).toMatch(/^Camera, telemetry và dataset cho dự án AI\/IoT\. Dành cho .+\. Giá 35\.900\.000 ₫, giao hàng toàn quốc\.$/);
  });

  it("asks for a quote on combos and keeps the owner's SEO text as is", () => {
    expect(productDescription({ ...base, kind: "combo", variants: [] })).toContain("Nhận báo giá theo quy mô lớp.");
    expect(productDescription({ ...base, seoDescription: "Mô tả SEO riêng" })).toBe("Mô tả SEO riêng");
  });
});

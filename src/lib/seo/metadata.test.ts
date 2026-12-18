import { describe, expect, it } from "vitest";
import { articleTitle, pageMeta, productDescription } from "./metadata";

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

describe("pageMeta", () => {
  it("gives every page an absolute canonical and an og:url on the same address", () => {
    const meta = pageMeta({ title: "Cửa hàng", description: "Mô tả", path: "/cua-hang" });
    expect(meta.alternates?.canonical).toBe("https://www.droneviet.vn/cua-hang");
    expect(meta.openGraph).toMatchObject({ url: "https://www.droneviet.vn/cua-hang", title: "Cửa hàng", description: "Mô tả", siteName: "Drone Việt", locale: "vi_VN" });
  });

  it("lists both languages and x-default when the page has a translation", () => {
    const meta = pageMeta({ title: "Primary combo", description: "d", path: "/en/combo/a", lang: "en", translation: "/cua-hang/combo/a" });
    expect(meta.alternates?.languages).toEqual({
      vi: "https://www.droneviet.vn/cua-hang/combo/a",
      en: "https://www.droneviet.vn/en/combo/a",
      "x-default": "https://www.droneviet.vn/cua-hang/combo/a",
    });
    expect(meta.openGraph).toMatchObject({ locale: "en_US" });
  });

  it("keeps an absolute title and its text for og:title", () => {
    const meta = pageMeta({ title: { absolute: "Drone Việt | Trang chủ" }, description: "d", path: "/" });
    expect(meta.title).toEqual({ absolute: "Drone Việt | Trang chủ" });
    expect(meta.openGraph).toMatchObject({ title: "Drone Việt | Trang chủ", url: "https://www.droneviet.vn/" });
  });
});

describe("articleTitle", () => {
  it("adds the site name to a short headline", () => {
    expect(articleTitle("PID giữ thăng bằng cho drone")).toBe("PID giữ thăng bằng cho drone");
  });

  it("drops the site name when the headline is long enough to be cut in search results", () => {
    const long = "Cấu tạo một chiếc drone: khung, động cơ, ESC, mạch bay và pin";
    expect(articleTitle(long)).toEqual({ absolute: long });
  });
});

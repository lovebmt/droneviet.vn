import { describe, expect, it } from "vitest";
import { isPlaceholder, realFaq, realItems, realMarkdown } from "./placeholder";

const SEED = "Đang cập nhật — liên hệ Drone Việt qua Zalo để được tư vấn chi tiết.";

describe("placeholder", () => {
  it("treats empty text and the seed stand-in as placeholders", () => {
    expect(isPlaceholder(null)).toBe(true);
    expect(isPlaceholder("  ")).toBe(true);
    expect(isPlaceholder(SEED)).toBe(true);
    expect(isPlaceholder("đang cập nhật lịch")).toBe(true);
    expect(isPlaceholder("Bảo hành 12 tháng")).toBe(false);
  });

  it("filters list items and FAQ answers", () => {
    expect(realItems([SEED, "Đào tạo giáo viên 2 buổi"])).toEqual(["Đào tạo giáo viên 2 buổi"]);
    expect(realFaq([{ q: "VAT?", a: SEED }, { q: "Bảo hành?", a: "12 tháng" }])).toEqual([{ q: "Bảo hành?", a: "12 tháng" }]);
  });

  it("drops stand-in paragraphs from markdown", () => {
    expect(realMarkdown(`Đang cập nhật lịch và nội dung chi tiết của workshop.\n\n${SEED}`)).toBeNull();
    expect(realMarkdown(`Buổi học kéo dài 2 giờ.\n\n${SEED}`)).toBe("Buổi học kéo dài 2 giờ.");
    expect(realMarkdown(null)).toBeNull();
  });
});

import { describe, expect, it } from "vitest";
import { mainNav, navFor, PARTS_HREF } from "./nav";

const hrefs = (items: ReturnType<typeof navFor>) => items.flatMap((i) => [i.href, ...(i.children ?? []).map((c) => c.href)]);

describe("navFor", () => {
  it("keeps the full menu while parts are on sale", () => {
    expect(navFor(true)).toBe(mainNav);
  });

  it("drops the parts link when the store has no parts", () => {
    expect(hrefs(navFor(false))).not.toContain(PARTS_HREF);
    expect(hrefs(navFor(false))).toContain("/cua-hang?loai=drone");
    expect(hrefs(mainNav)).toContain(PARTS_HREF);
  });
});

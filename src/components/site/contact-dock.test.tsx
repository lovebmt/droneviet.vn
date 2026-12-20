import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ContactDock } from "./contact-dock";

let pathname = "/";
vi.mock("next/navigation", () => ({ usePathname: () => pathname }));

describe("ContactDock", () => {
  it("floats Zalo, call and Shopee buttons", () => {
    pathname = "/cua-hang";
    render(<ContactDock contact={{ zalo: "0384070636", phone: "0384 070 636" }} />);
    const dock = screen.getByRole("navigation", { name: "Liên hệ nhanh" });
    expect(dock.className).toContain("fixed");
    expect(screen.getByRole("link", { name: "Nhắn Zalo" })).toHaveAttribute("href", "https://zalo.me/0384070636");
    expect(screen.getByRole("link", { name: "Gọi 0384 070 636" })).toHaveAttribute("href", "tel:0384070636");
    expect(screen.getByRole("link", { name: "Shop Drone Việt trên Shopee" })).toHaveAttribute("href", "https://shopee.vn/droneviet.vn");
  });

  it("leaves out contacts the owner has not set", () => {
    pathname = "/";
    render(<ContactDock contact={{ zalo: null, phone: null }} />);
    expect(screen.queryByRole("link", { name: "Nhắn Zalo" })).not.toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });

  it("is hidden in the admin", () => {
    pathname = "/admin/don-hang";
    render(<ContactDock contact={{ zalo: "0384070636", phone: "0384070636" }} />);
    expect(screen.queryByRole("navigation", { name: "Liên hệ nhanh" })).not.toBeInTheDocument();
  });
});

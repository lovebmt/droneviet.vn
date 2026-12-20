"use client";

import { usePathname } from "next/navigation";
import { Phone, ShoppingBag } from "lucide-react";
import type { ContactSettings } from "@/lib/api/types";
import { SHOPEE_URL, zaloLink } from "@/lib/seo/site";

const BUTTON =
  "grid h-12 w-12 place-items-center rounded-full text-white shadow-lg shadow-ink/20 ring-2 ring-white transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky";

/** Floating Zalo / call / Shopee buttons, kept on screen while scrolling. Hidden in the admin. */
export function ContactDock({ contact }: { contact: Pick<ContactSettings, "zalo" | "phone"> }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  const zalo = zaloLink(contact.zalo);
  const phone = contact.phone?.replace(/\s/g, "");
  return (
    <nav
      aria-label="Liên hệ nhanh"
      className="fixed right-4 z-40 flex flex-col gap-3 bottom-[max(1.25rem,env(safe-area-inset-bottom))] sm:right-6"
    >
      {zalo ? (
        <a href={zalo} target="_blank" rel="noopener noreferrer" aria-label="Nhắn Zalo" title="Nhắn Zalo" className={`${BUTTON} bg-[#0068ff]`}>
          <span aria-hidden="true" className="text-[13px] font-bold tracking-tight">Zalo</span>
        </a>
      ) : null}
      {phone ? (
        <a href={`tel:${phone}`} aria-label={`Gọi ${contact.phone}`} title={`Gọi ${contact.phone}`} className={`${BUTTON} bg-[#16a34a]`}>
          <Phone size={22} strokeWidth={2} aria-hidden="true" />
        </a>
      ) : null}
      <a href={SHOPEE_URL} target="_blank" rel="noopener noreferrer" aria-label="Shop Drone Việt trên Shopee" title="Shop trên Shopee" className={`${BUTTON} bg-[#ee4d2d]`}>
        <ShoppingBag size={22} strokeWidth={2} aria-hidden="true" />
      </a>
    </nav>
  );
}

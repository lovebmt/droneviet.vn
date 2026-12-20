"use client";

import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import type { ContactSettings } from "@/lib/api/types";
import { SHOPEE_URL, zaloLink } from "@/lib/seo/site";

const BUTTON =
  "grid h-12 w-12 place-items-center rounded-full text-white shadow-lg shadow-ink/20 ring-2 ring-white transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky";

/** Shopee's mark: a white shopping bag with an "S", drawn on the brand orange of the button. */
function ShopeeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      <path d="M8.6 8V6.6a3.4 3.4 0 0 1 6.8 0V8" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4.2 8h15.6l-1.1 12.1a2 2 0 0 1-2 1.9H7.3a2 2 0 0 1-2-1.9z" fill="#fff" />
      <text x="12" y="19" textAnchor="middle" fontSize="10.5" fontWeight="800" fontFamily="Arial, Helvetica, sans-serif" fill="#ee4d2d">S</text>
    </svg>
  );
}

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
        <ShopeeIcon />
      </a>
    </nav>
  );
}

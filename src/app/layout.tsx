import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import { SiteJsonLd } from "@/components/seo/site-json-ld";
import { AnnouncementBar } from "@/components/site/announcement-bar";
import { GoogleTag } from "@/components/seo/google-tag";
import { ContactDock } from "@/components/site/contact-dock";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { getSettings, listProducts } from "@/lib/api/server";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.droneviet.vn"),
  title: {
    default: "Drone Việt | Drone, flycam cho giáo dục",
    template: "%s | Drone Việt",
  },
  description: "Drone Việt cung cấp giải pháp drone, flycam trọn bộ cho giáo dục: cấp 1, 2, 3, đại học, trường quốc tế và trung tâm STEAM. Combo lớp học, drone, linh kiện, đào tạo và chứng chỉ.",
  // Pages without their own openGraph inherit this; og:title and og:description fall back to the page's title and description.
  openGraph: { type: "website", siteName: "Drone Việt", locale: "vi_VN" },
  twitter: { card: "summary_large_image" },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [settings, parts, accessories] = await Promise.all([getSettings(), listProducts("part"), listProducts("accessory")]);
  const hasParts = parts.length + accessories.length > 0;
  return (
    <html lang="vi" className={beVietnam.variable}>
      <head>
        {/* Zalo Platform domain verification: must be near the top of <head>, not streamed metadata. */}
        <meta name="zalo-platform-site-verification" content="PzQUCUMW91XYhF8xX8af0KEYinklr6XDDJCo" />
      </head>
      <body className="flex min-h-screen flex-col">
        <a href="#noi-dung" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
          Bỏ qua tới nội dung
        </a>
        <SiteJsonLd settings={settings} />
        <AppProviders>
          <AnnouncementBar announcement={settings.announcement} />
          <SiteHeader hasParts={hasParts} />
          <main id="noi-dung" className="flex-1">{children}</main>
          <SiteFooter settings={settings} hasParts={hasParts} />
          <ContactDock contact={settings.contact} />
        </AppProviders>
        <GoogleTag />
      </body>
    </html>
  );
}

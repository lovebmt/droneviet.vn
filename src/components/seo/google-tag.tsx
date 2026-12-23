import Script from "next/script";

/** Google tag for Google Analytics 4 (property "droneviet.vn"). Loaded after hydration, production only. */
export const GOOGLE_TAG_ID = "GTM-WHQ768MD";

export function GoogleTag() {
  if (process.env.NODE_ENV !== "production") return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`} strategy="afterInteractive" />
      <Script id="google-tag" strategy="afterInteractive">
        {"window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());"}
      </Script>
    </>
  );
}

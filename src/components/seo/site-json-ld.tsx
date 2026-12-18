import type { PublicSettings } from "@/lib/api/types";
import { JsonLd } from "@/lib/seo/json-ld";
import { absolute, SITE_ALTERNATE_NAMES, SITE_NAME, SITE_PROFILES, SITE_SUMMARY, SITE_URL, zaloLink } from "@/lib/seo/site";

/**
 * Organization and WebSite (with site search) for every page; contact details come from admin settings.
 * The alternate names and official profiles help Google recognise the brand, which it needs before showing sitelinks.
 */
export function SiteJsonLd({ settings }: { settings: PublicSettings }) {
  const { contact } = settings;
  const zalo = zaloLink(contact.zalo);
  const sameAs = [...SITE_PROFILES, ...(zalo ? [zalo] : [])];
  return (
    <JsonLd
      data={[
        {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: contact.companyName ?? SITE_NAME,
          alternateName: contact.companyName ? [SITE_NAME, ...SITE_ALTERNATE_NAMES] : SITE_ALTERNATE_NAMES,
          url: SITE_URL,
          logo: absolute("/icon.png"),
          description: SITE_SUMMARY,
          ...(contact.email ? { email: contact.email } : {}),
          ...(contact.phone ? { telephone: contact.phone } : {}),
          ...(contact.address ? { address: { "@type": "PostalAddress", streetAddress: contact.address, addressCountry: "VN" } } : {}),
          ...(sameAs.length ? { sameAs } : {}),
          areaServed: "VN",
        },
        {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: SITE_NAME,
          alternateName: SITE_ALTERNATE_NAMES,
          url: SITE_URL,
          inLanguage: "vi",
          publisher: { "@id": `${SITE_URL}/#organization` },
          potentialAction: { "@type": "SearchAction", target: `${SITE_URL}/tim-kiem?q={search_term_string}`, "query-input": "required name=search_term_string" },
        },
      ]}
    />
  );
}

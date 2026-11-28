import { site } from "@/content/site";
import { licensingInsuranceUrl, saferUrl } from "@/lib/fmcsa";

/** Trailing-slash-safe base URL shared by metadata, sitemap, robots and OG. */
export const siteUrl = (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");

export const siteDescription =
  "KVN Transport Inc is a US for-hire motor carrier running interstate general freight — USDOT 3530636, MC-1175265, Lodi, California. Dispatch, track & trace, safety & compliance and road service.";

/** Pages that are public and intended for search engines. */
export const publicRoutes = [
  "/",
  "/services",
  "/how-we-work",
  "/safety-compliance",
  "/broker-onboarding",
  "/drive-with-us",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
] as const;

/** Fixed so builds are reproducible; update when site content changes materially. */
export const lastModified = new Date("2026-11-28T00:00:00.000Z");

/**
 * Escapes `<` so a value can never close the surrounding <script> tag.
 * The official Next.js JSON-LD guide recommends this minimal sanitisation.
 */
function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

/** Verified-only structured data. No ownership, location-of-staff or superlative claims. */
export const organizationJsonLd = serializeJsonLd({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: site.name,
      legalName: site.legalName,
      url: siteUrl,
      telephone: site.phone.display,
      email: site.email,
      description:
        "A US for-hire motor carrier for interstate general freight, with a registered address in Lodi, California. USDOT 3530636, MC-1175265.",
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: site.address.region,
        postalCode: site.address.postalCode,
        addressCountry: site.address.country,
      },
      identifier: [
        { "@type": "PropertyValue", propertyID: "USDOT", value: site.usdot },
        { "@type": "PropertyValue", propertyID: "MC", value: site.mc },
      ],
      sameAs: [saferUrl, licensingInsuranceUrl],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: site.name,
      inLanguage: "en-US",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
});

import { services } from "@/content/services";
import { site } from "@/content/site";

/**
 * LocalBusiness structured data (PLAN.md §7), rendered once in the root layout.
 * Only facts we actually have: no opening hours, ratings or geo until confirmed.
 * Escapes "<" as the Next.js JSON-LD guide recommends.
 */
export function LocalBusinessJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    telephone: site.phones[0].e164,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressRegion: site.location.region,
      addressCountry: "GH",
    },
    areaServed: [
      ...site.areasServed.map((name) => ({ "@type": "City", name })),
      { "@type": "Country", name: site.location.country },
    ],
    contactPoint: site.phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.e164,
      contactType: "customer service",
      areaServed: "GH",
      availableLanguage: ["en"],
    })),
    sameAs: [site.socials.facebook.url, site.socials.instagram.url],
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}

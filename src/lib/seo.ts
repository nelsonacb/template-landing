import type { SiteConfig } from "../types/site";

export function buildLocalBusinessJsonLd(site: SiteConfig): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": site.schemaType,
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: `+${site.whatsapp}`,
    address: site.address,
    openingHours: site.schedule.map((s) => `${s.days} ${s.hours}`),
  };
}

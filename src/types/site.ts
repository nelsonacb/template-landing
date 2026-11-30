import type { ImageMetadata } from "astro";

export interface Service {
  name: string;
  description?: string;
  price?: number;
}

export interface Schedule {
  days: string;
  hours: string;
}

export interface GalleryImage {
  src: ImageMetadata;
  alt: string;
}

export interface SiteConfig {
  lang: string;
  name: string;
  tagline: string;
  description: string;
  url: string;
  /** Tipo de schema.org: BeautySalon, Dentist, AutoRepair, LodgingBusiness... */
  schemaType: string;
  whatsapp: string;
  whatsappMessage: string;
  currency: string;
  address: string;
  mapUrl: string;
  schedule: Schedule[];
  hero: { image: ImageMetadata; alt: string; cta: string };
  about: string;
  services: Service[];
  gallery: GalleryImage[];
  credit: { text: string; url: string };
}

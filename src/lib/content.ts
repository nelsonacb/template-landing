import { createReader } from "@keystatic/core/reader";
import type { ImageMetadata } from "astro";
import keystaticConfig from "../../keystatic.config";
import { defaults } from "../config/defaults";
import type { SiteConfig } from "../types/site";

const reader = createReader(process.cwd(), keystaticConfig);

const imageModules = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/images/**/*.{jpg,jpeg,png,webp,avif}",
  { eager: true },
);

/** Keystatic guarda el nombre del archivo; aquí lo convertimos en imagen optimizable. */
function resolveImage(stored: string | null | undefined, fallback: ImageMetadata): ImageMetadata {
  const name = stored?.split("/").pop();
  if (!name) return fallback;
  const hit = Object.entries(imageModules).find(([path]) => path.endsWith(`/${name}`));
  return hit ? hit[1].default : fallback;
}

/** Une lo que se edita en el panel con los valores de respaldo. */
export async function loadSite(): Promise<SiteConfig> {
  const [negocio, portada, nosotros, servicios, galeria, contacto] = await Promise.all([
    reader.singletons.negocio.read(),
    reader.singletons.portada.read(),
    reader.singletons.nosotros.read(),
    reader.singletons.servicios.read(),
    reader.singletons.galeria.read(),
    reader.singletons.contacto.read(),
  ]);
  const d = defaults;

  return {
    lang: d.lang,
    name: negocio?.name || d.name,
    tagline: negocio?.tagline || d.tagline,
    description: negocio?.description || d.description,
    url: negocio?.url || d.url,
    schemaType: negocio?.schemaType || d.schemaType,
    whatsapp: negocio?.whatsapp || d.whatsapp,
    whatsappMessage: negocio?.whatsappMessage || d.whatsappMessage,
    currency: negocio?.currency || d.currency,
    address: contacto?.address || d.address,
    mapUrl: contacto?.mapUrl || d.mapUrl,
    schedule: contacto?.schedule.length
      ? contacto.schedule.map((s) => ({ days: s.days, hours: s.hours }))
      : d.schedule,
    hero: {
      image: resolveImage(portada?.image, d.hero.image),
      alt: portada?.alt || d.hero.alt,
      cta: portada?.cta || d.hero.cta,
    },
    about: nosotros?.text || d.about,
    services: servicios?.items.length
      ? servicios.items.map((s) => ({
          name: s.name,
          description: s.description || undefined,
          price: s.price ?? undefined,
        }))
      : d.services,
    gallery: galeria?.items.length
      ? galeria.items.map((g) => ({ src: resolveImage(g.image, d.hero.image), alt: g.alt }))
      : d.gallery,
    credit: {
      text: negocio?.creditText || d.credit.text,
      url: negocio?.creditUrl || d.credit.url,
    },
  };
}

import type { SiteConfig } from '../types/site';
import hero from '../assets/images/portada/hero.jpg';
import g1 from '../assets/images/galeria/g1.jpg';
import g2 from '../assets/images/galeria/g2.jpg';
import g3 from '../assets/images/galeria/g3.jpg';

/** Contenido de respaldo: se usa si falta algo en el panel (Keystatic). */
export const defaults = {
  lang: 'es',
  name: 'Salón Marea',
  tagline: 'Cortes, color y tratamientos en el corazón del Vedado.',
  description:
    'Salón de belleza en el Vedado, La Habana. Reserva tu cita por WhatsApp.',
  url: 'https://salonmarea.example.com',
  schemaType: 'BeautySalon',
  whatsapp: '5351234567',
  whatsappMessage: 'Hola, quiero reservar una cita.',
  currency: 'CUP',
  address: 'Calle 23 e/ J y K, Vedado, La Habana',
  mapUrl: 'https://maps.google.com/?q=Vedado+La+Habana',
  schedule: [
    { days: 'Lunes a sábado', hours: '9:00 am a 6:00 pm' },
    { days: 'Domingo', hours: 'Cerrado' },
  ],
  hero: {
    image: hero,
    alt: 'Interior del salón',
    cta: 'Reservar por WhatsApp',
  },
  about: 'Llevamos diez años atendiendo con cita previa.',
  services: [
    { name: 'Corte', description: 'Lavado, corte y secado.', price: 1500 },
  ],
  gallery: [
    { src: g1, alt: 'Corte de cabello' },
    { src: g2, alt: 'Color y mechas' },
    { src: g3, alt: 'Peinado para boda' },
  ],
  credit: {
    text: 'Página hecha por Auge Digital',
    url: 'https://wa.me/5359120806',
  },
} satisfies SiteConfig;

import { config, fields, singleton } from "@keystatic/core";

const IMAGES = "src/assets/images";

export default config({
  storage: { kind: "local" },
  ui: {
    brand: { name: "Panel del sitio" },
    navigation: {
      Sitio: ["negocio", "contacto"],
      Secciones: ["portada", "nosotros", "servicios", "galeria"],
    },
  },
  singletons: {
    negocio: singleton({
      label: "Datos del negocio",
      path: "src/content/negocio",
      schema: {
        name: fields.text({ label: "Nombre del negocio", validation: { isRequired: true } }),
        tagline: fields.text({ label: "Frase principal" }),
        description: fields.text({ label: "Descripción para Google", multiline: true }),
        url: fields.url({ label: "Dirección web del sitio" }),
        schemaType: fields.select({
          label: "Tipo de negocio",
          options: [
            { label: "Salón de belleza", value: "BeautySalon" },
            { label: "Clínica dental", value: "Dentist" },
            { label: "Taller", value: "AutoRepair" },
            { label: "Alojamiento", value: "LodgingBusiness" },
            { label: "Restaurante", value: "Restaurant" },
            { label: "Tienda", value: "Store" },
            { label: "Otro negocio local", value: "LocalBusiness" },
          ],
          defaultValue: "LocalBusiness",
        }),
        whatsapp: fields.text({
          label: "WhatsApp",
          description: "Con código de país (53) y sin + ni espacios. Ej: 5351234567",
          validation: { isRequired: true },
        }),
        whatsappMessage: fields.text({ label: "Mensaje inicial de WhatsApp" }),
        currency: fields.text({ label: "Moneda de los precios", description: "CUP, USD..." }),
        creditText: fields.text({ label: "Texto de crédito (pie de página)" }),
        creditUrl: fields.url({ label: "Enlace del crédito" }),
      },
    }),
    portada: singleton({
      label: "Portada",
      path: "src/content/portada",
      schema: {
        image: fields.image({
          label: "Foto de portada",
          description: "Horizontal, de 1600 px de ancho como máximo.",
          directory: `${IMAGES}/portada`,
        }),
        alt: fields.text({ label: "Descripción de la foto" }),
        cta: fields.text({ label: "Texto del botón principal" }),
      },
    }),
    nosotros: singleton({
      label: "Sobre nosotros",
      path: "src/content/nosotros",
      schema: {
        text: fields.text({ label: "Texto", multiline: true }),
      },
    }),
    servicios: singleton({
      label: "Servicios y precios",
      path: "src/content/servicios",
      schema: {
        items: fields.array(
          fields.object({
            name: fields.text({ label: "Servicio", validation: { isRequired: true } }),
            description: fields.text({ label: "Descripción", multiline: true }),
            price: fields.number({ label: "Precio", validation: { min: 0 } }),
          }),
          { label: "Servicios", itemLabel: (props) => props.fields.name.value },
        ),
      },
    }),
    galeria: singleton({
      label: "Galería de fotos",
      path: "src/content/galeria",
      schema: {
        items: fields.array(
          fields.object({
            image: fields.image({ label: "Foto", directory: `${IMAGES}/galeria` }),
            alt: fields.text({ label: "Descripción de la foto" }),
          }),
          { label: "Fotos", itemLabel: (props) => props.fields.alt.value },
        ),
      },
    }),
    contacto: singleton({
      label: "Contacto y horario",
      path: "src/content/contacto",
      schema: {
        address: fields.text({ label: "Dirección" }),
        mapUrl: fields.url({ label: "Enlace de Google Maps" }),
        schedule: fields.array(
          fields.object({
            days: fields.text({ label: "Días", validation: { isRequired: true } }),
            hours: fields.text({ label: "Horario" }),
          }),
          { label: "Horario", itemLabel: (props) => props.fields.days.value },
        ),
      },
    }),
  },
});

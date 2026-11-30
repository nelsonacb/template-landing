# Plantilla landing de negocio (Astro 7.4 + Tailwind 4 + TypeScript)

Para salones, clínicas, talleres, hostales y negocios de servicios.

## Cliente nuevo

1. Copia la carpeta con el nombre del cliente.
2. Edita `src/config/site.ts` (datos) y reemplaza las fotos de `src/assets/` (hero.jpg y g1-g3.jpg; mejor 1600 px de ancho como máximo).
3. Colores en `src/styles/global.css` (bloque @theme) y `theme-color` en BaseLayout.
4. `npm install`, `npm run dev` para ver, `npm run build` para generar `dist/`.
5. Sube el CONTENIDO de `dist/` a `public_html` en Hostinger.

## Estructura

- `types/`: contratos TypeScript. `config/`: datos del cliente. `lib/`: funciones puras.
- `components/`: secciones reutilizables. `layouts/`: HTML base y SEO.
- Cero JavaScript en el navegador, imágenes WebP responsivas y CSS dentro del HTML.

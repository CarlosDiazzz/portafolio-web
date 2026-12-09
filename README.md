# Portafolio web · Carlos Díaz Vásquez

Sitio estático (Astro + TypeScript + Tailwind CSS v4, animaciones con Motion, tipografía IBM Plex), en español (`/`) e inglés (`/en/`). Sin base de datos, sin servidor de aplicación y sin rastreadores. Contacto solo con enlaces.

## Comandos

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/
npm run preview    # sirve dist/ en local
npm run check      # revisa tipos
```

Dominio real: `SITE_URL=https://tu-dominio.com npm run build` (afecta canonical, Open Graph, sitemap y robots.txt). Sin `SITE_URL` usa `https://example.com`.

## Actualizar el contenido

- Texto: `src/i18n/es.ts` y `src/i18n/en.ts` (mantén ambos en paralelo). Los tipos están en `src/i18n/types.ts`.
- Correo, LinkedIn y GitHub: `src/i18n/contact.ts`.
- Maquetación: `src/components/Landing.astro`. Metaetiquetas: `src/layouts/Base.astro`. Colores y fuentes: `src/styles/global.css` (modo claro/oscuro según el sistema).
- Capturas: WebP en `src/assets/capturas/`; se optimizan a AVIF/WebP en el build. Solo se publican capturas aprobadas, con datos de ejemplo.
- CV: `public/CV_Carlos_Diaz_Vasquez.pdf` (es) y `public/CV_Carlos_Diaz_Vasquez_EN.pdf` (en). Se generan desde `cv-src/` (HTML) con Chromium; si cambias el CV, actualiza también esos PDFs.
- Imagen para compartir: `public/og.png` (1200×630). Se regenera con `npx playwright install chromium && node tools/og.mjs`.

## Despliegue en el VPS

`npm run build` y copia `dist/` al directorio que sirve Nginx/Caddy. Es solo HTML, CSS, imágenes y PDFs.

## Calidad

Proyectos: tarjetas compactas que abren un modal (`<dialog>` nativo) con el detalle; el texto sale de `projects` en `src/i18n/*.ts`. Las capturas (`shots`) rotan cada 5 s, con botón de pausa; hay también un botón global de pausa. El modo claro/oscuro sigue al sistema y se puede cambiar con el botón del encabezado (se guarda en `localStorage`).

Animaciones: `<script>` al final de `src/components/Landing.astro` (Motion: revelado al hacer scroll, contadores, barra de progreso). Se desactivan con `prefers-reduced-motion` y el contenido queda visible si JavaScript falla; la entrada del hero es solo CSS.

Lighthouse (local, build de producción): 99–100 en Rendimiento, Accesibilidad, Buenas prácticas y SEO, en móvil y escritorio, en ambos idiomas.

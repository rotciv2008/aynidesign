# AYNI DISEÑO WEB — Sitio Web Estático

Proyecto *one-page* con dirección de arte elegante y corporativa (`#000000`, `#FFFFFC`, `#E60000`, `#FF7F11`).

## Estructura
- `index.html`: estructura semántica de las 8 secciones.
- `css/styles.css`: estilos responsive y variables de marca (`:root`).
- `js/config.js`: datos globales (WhatsApp, horarios y configuración de GA4).
- `js/content.js`: textos editables de problemas, servicios, beneficios, qué incluye y preguntas frecuentes.
- `js/main.js`: menú móvil, marquesina continua, renderizado de contenido y eventos.
- `assets/images/`: carpeta donde debes colocar las imágenes entregadas:
  - `S1S1_1.jpeg` (portada lado derecho)
  - `S2S1_1.jpg` (problemas lado derecho, bordes difuminados)
  - `S3S1_1.jpg` (servicios portada transparencia)
  - `S3S1_2.jpg` (servicios final)
  - `S5S1_1.jpg` (qué incluye lado izquierdo)
  - `S6S1_1.png` (proceso tipo portada)

## Pendientes antes de publicar
1. **Confirmar número de WhatsApp:** en la ficha figura `3002000500` (Sección 2) y `300 200 0000` (Sección 8).
2. **Subir imágenes** a `assets/images/` con los nombres exactos.
3. **Definir dominio oficial** y actualizar `canonical` en `index.html`, `robots.txt` y `sitemap.xml`.
4. **Google Analytics 4:** ingresar el `measurementId` real en `js/config.js` y cambiar `enabled` a `true`.
5. **Google Search Console:** verificar propiedad y enviar el `sitemap.xml`.

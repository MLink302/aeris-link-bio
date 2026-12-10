# Aeris · Link en bio

Página tipo "link en bio" con landing de servicios para la agencia de viajes **Aeris** y su línea de visas **Ameri.Pass**.
Sale del prototipo hecho en Figma Make y está construida con **React + Vite + TypeScript + Tailwind CSS**.

No usa base de datos: el formulario arma un mensaje y lo abre en WhatsApp con el número de la agencia.

## Qué incluye

- **Hub (link en bio):** logo, fondo de playa, botón de WhatsApp, testimonios, servicios, redes sociales, RNT y política de datos.
- **Landing de servicios:** Hoteles, Parques temáticos, Cruceros, Viajes a la medida y Visas (Ameri.Pass). Cada servicio cambia el video, el texto y el formulario.
- **Formulario de 3 pasos** según el servicio:
  - Hoteles: destino con autocompletado, fechas, adultos, niños con edades, habitaciones, presupuesto.
  - Parques: parques, fechas, viajeros, habitaciones, presupuesto.
  - Cruceros: destino, naviera (Royal Caribbean, Disney, Celebrity), puerto de salida según la naviera, fechas, cabina, viajeros, presupuesto.
  - Viajes a la medida: destino, fechas, viajeros, habitaciones, presupuesto.
  - Visas: primera vez, renovación, negación previa o FOIA, número de personas, ciudad.
- **Vista previa del mensaje** antes de abrir WhatsApp. El indicativo del celular del usuario se puede cambiar (+57 por defecto).
- **Visor de testimonios** vertical estilo TikTok, filtrado por servicio.
- **Enlaces directos por servicio** para anuncios o historias: `/?servicio=cruceros`, `/?servicio=visas`, etc. El botón "atrás" del celular vuelve al inicio.

## Desarrollo

Requiere Node 20+ y pnpm.

```bash
pnpm install
pnpm dev        # servidor local en http://localhost:5173
pnpm build      # revisa tipos y genera /dist
pnpm preview    # sirve /dist para probar el build
pnpm lint
```

## Dónde cambiar cosas

| Qué | Archivo |
| --- | --- |
| Número de WhatsApp, redes, datos legales (RNT, NIT, correo) | `src/config/site.ts` |
| Textos y videos de cada servicio | `src/data/services.ts` |
| Testimonios y a qué servicio pertenecen | `src/data/testimonials.ts` |
| Navieras, puertos, destinos y cabinas de cruceros | `src/data/cruises.ts` |
| Destinos sugeridos para hoteles | `src/data/destinations.ts` |
| Rangos de presupuesto | `src/data/budget.ts` |
| Texto de los mensajes de WhatsApp | `src/lib/message.ts` |
| Videos, logos y fondo | `public/media/` |

## Publicar en el subdominio

El sitio es estático: después de `pnpm build`, todo lo que hay que subir está en la carpeta `dist/`.

1. `pnpm build`
2. Sube **el contenido** de `dist/` (no la carpeta) a la raíz del subdominio.
   - Hostinger / cPanel: Administrador de archivos → carpeta del subdominio → subir. `dist/.htaccess` ya trae caché y tipos de video.
   - Netlify / Vercel / Cloudflare Pages: comando `pnpm build`, carpeta de salida `dist`.
3. Activa HTTPS (certificado SSL) en el panel del hosting.

Si el sitio queda en una subcarpeta (por ejemplo `dominio.com/links/`) y no en la raíz de un subdominio, compila con `pnpm build --base=/links/`.

## Pendientes antes de publicar

- [ ] Razón social, NIT, correo de habeas data y número RNT reales en `src/config/site.ts` (hoy muestran marcadores entre corchetes).
- [ ] Videos propios de Hoteles, Parques y Viajes a la medida (hoy usan el de Cruceros).
- [ ] Fotos propias de cabinas (hoy vienen de Unsplash).
- [ ] Cuando se sepa el subdominio, poner la URL completa en `og:image` de `index.html` (ej. `https://links.aeris.com.co/og-image.jpg`) para que la vista previa salga al compartir el enlace en WhatsApp o Facebook.
- [ ] Logos en PNG con fondo transparente (opcional).

# Portfolio — Zexu Guo

Portfolio interactivo: una historia contada haciendo scroll sobre una silueta. Cada parte del cuerpo abre una sección:

| Parte | Sección |
|---|---|
| Corazón | Quién soy |
| Cerebro | Lo que sé (formación y tecnologías) |
| Manos | Proyectos |
| Piernas | Constancia (triatlón) |
| Ojos | Hacia dónde voy y contacto |

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS y GSAP ScrollTrigger. En móvil las secciones se apilan sin zoom.

## Editar el contenido

Todo el texto vive en `src/data/sections.ts`. La silueta está en `src/components/Silhouette.tsx`.

Los botones de llamada a la acción sin `href` no se muestran, así que se puede dejar uno preparado sin que aparezca un enlace roto.

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Idiomas

La web está en 10 idiomas: es (original), en, zh, ca, fr, de, it, pt, ja y ko. Cada uno tiene su ruta (`/en`, `/zh`…) y se genera como página estática.

- **Textos**: `src/i18n/diccionarios/<código>.ts`. La forma está en `src/i18n/tipos.ts`, así que si falta un texto en algún idioma el build falla. Lo que va entre `*asteriscos*` sale en cursiva serif.
- **Datos que no se traducen** (email, enlaces, imágenes, cifras): `src/data/contenido.ts` y `src/data/proyectos.ts`.
- **Idioma al entrar por `/`**: lo decide `src/proxy.ts`. Primero mira el idioma elegido en el selector (cookie `idioma`), luego el del navegador, y si no tenemos ninguno de esos usa inglés.
- **Añadir un idioma**: añadirlo en `src/i18n/config.ts`, crear su diccionario e importarlo en `src/i18n/index.ts`.

# Portfolio — Zexu Guo

Portfolio de una página: portada, qué hago, proyectos, herramientas, sobre mí y contacto.

La sección de proyectos (`Trabajo.tsx`) tiene tres piezas:

| Pieza | Componente |
|---|---|
| Al llegar, las imágenes salen en anillo, se juntan y se despliegan en una tira que se recorre con el scroll | `Pelicula.tsx` |
| Índice con la barra que sigue al ratón | `Indice.tsx` |
| Ficha a pantalla completa; la imagen crece desde donde la pulsas (View Transitions) | `Fichas.tsx` |

Con `prefers-reduced-motion` la tira es una cuadrícula normal.

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS y GSAP ScrollTrigger.

## Editar el contenido

- **Textos**: `src/i18n/diccionarios/` (ver «Idiomas»).
- **Proyectos**: `src/data/proyectos.ts` y su texto en cada diccionario.
- **Imágenes**: cada proyecto tiene dos. `portada-<id>.webp` es la del carrusel de la portada (ruta `/portadas` en desarrollo). `obra-<id>.webp` es la lámina técnica de la sección de proyectos: el proyecto dibujado como un objeto isométrico sobre la misma peana, con fondo de color, número de serie y datos técnicos. Se generan con `node scripts/obras/hacer.mjs [id…]` (una figura por proyecto en `scripts/obras/figuras/`, piezas comunes en `scripts/obras/comun.mjs`, kit isométrico MIT en `scripts/obras/kit/`). Las etiquetas van en inglés técnico para valer en los 10 idiomas y solo llevan datos del caso de estudio.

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

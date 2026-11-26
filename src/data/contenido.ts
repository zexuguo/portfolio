/** Datos fijos del portfolio (iguales en todos los idiomas). Los textos están en src/i18n/diccionarios/. */

/** URL del CV descargable. null = oculto hasta tener una versión sin teléfono ni código postal. */
export const CV_URL: string | null = null;
export const EMAIL = "zexuguo34@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/zexu-guo-b4517740a/";
export const GITHUB = "https://github.com/zexuguo";
/** Dirección pública de la web (metadatos, robots y sitemap). */
export const SITE_URL = "https://portfolio-eta-flame-qgz8fcktoj.vercel.app";

/** Cifras comprobables (salen de proyectos y del bloque técnico); su texto va en el diccionario, en el mismo orden. */
export const CIFRAS = [7, 2, 305, 43];

/** Fotos reales (de LinkedIn). alt y pie van en el diccionario. */
export const FOTOS = {
  perfil: "/fotos/perfil.webp",
  eventoRetrato: "/fotos/evento-retrato.webp",
  evento: "/fotos/evento.webp",
  pitch: "/fotos/pitch.webp",
} as const;

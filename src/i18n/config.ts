/**
 * Idiomas del portfolio. Cada uno vive en /<código> (p. ej. /en, /zh) y tiene su diccionario en
 * src/i18n/diccionarios/<código>.ts. Para añadir uno: entrada aquí + diccionario + importarlo en index.ts.
 *  - nombre: cómo se llama el idioma en su propio idioma (así lo reconoce quien lo habla).
 *  - html: etiqueta BCP 47 para <html lang> y para formatear la hora.
 *  - og: locale de Open Graph.
 */
export const IDIOMAS = {
  es: { nombre: "Español", html: "es-ES", og: "es_ES" },
  en: { nombre: "English", html: "en", og: "en_US" },
  zh: { nombre: "中文", html: "zh-Hans", og: "zh_CN" },
  ca: { nombre: "Català", html: "ca", og: "ca_ES" },
  fr: { nombre: "Français", html: "fr", og: "fr_FR" },
  de: { nombre: "Deutsch", html: "de", og: "de_DE" },
  it: { nombre: "Italiano", html: "it", og: "it_IT" },
  pt: { nombre: "Português", html: "pt", og: "pt_PT" },
  ja: { nombre: "日本語", html: "ja", og: "ja_JP" },
  ko: { nombre: "한국어", html: "ko", og: "ko_KR" },
} as const;

export type Idioma = keyof typeof IDIOMAS;
export const CODIGOS = Object.keys(IDIOMAS) as Idioma[];

/** Idioma original (el que escribe zexu); los demás son traducciones de este. */
export const ORIGINAL: Idioma = "es";
/** Si el navegador pide un idioma que no tenemos, se sirve inglés (lo lee casi cualquier reclutador). */
export const RESERVA: Idioma = "en";
/** Cookie donde se recuerda el idioma elegido a mano en el selector. */
export const COOKIE_IDIOMA = "idioma";

export const esIdioma = (s: string | undefined | null): s is Idioma => !!s && Object.hasOwn(IDIOMAS, s);

/** Idiomas sin espacios entre palabras: el manifiesto se trocea con Intl.Segmenter. */
export const SIN_ESPACIOS: readonly Idioma[] = ["zh", "ja"];

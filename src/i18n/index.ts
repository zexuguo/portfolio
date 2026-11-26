import type { Diccionario } from "./tipos";
import type { Idioma } from "./config";
import es from "./diccionarios/es";
import en from "./diccionarios/en";
import zh from "./diccionarios/zh";
import ca from "./diccionarios/ca";
import fr from "./diccionarios/fr";
import de from "./diccionarios/de";
import it from "./diccionarios/it";
import pt from "./diccionarios/pt";
import ja from "./diccionarios/ja";
import ko from "./diccionarios/ko";

/**
 * Diccionarios de todos los idiomas. Solo se importan desde Server Components, así que no
 * llegan al navegador: cada página estática lleva ya su texto en el HTML.
 */
const DICCIONARIOS: Record<Idioma, Diccionario> = { es, en, zh, ca, fr, de, it, pt, ja, ko };

export const diccionario = (idioma: Idioma): Diccionario => DICCIONARIOS[idioma];

/** Sustituye {clave} por su valor: rellenar("Abrir {titulo}", { titulo: "Kronos" }). */
export const rellenar = (plantilla: string, valores: Record<string, string>) =>
  plantilla.replace(/\{(\w+)\}/g, (m, k: string) => valores[k] ?? m);

/** Texto sin los *asteriscos* de acento (para alt, aria-label, metadatos…). */
export const sinAcentos = (texto: string) => texto.replace(/\*/g, "");

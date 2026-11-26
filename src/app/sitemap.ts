import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/contenido";
import { CODIGOS, IDIOMAS } from "@/i18n/config";

/** Una entrada por idioma, cada una con sus alternativas (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(CODIGOS.map((c) => [IDIOMAS[c].html, `${SITE_URL}/${c}`]));
  return CODIGOS.map((c) => ({
    url: `${SITE_URL}/${c}`,
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
  }));
}

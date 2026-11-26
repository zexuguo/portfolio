import SelectorIdioma from "./SelectorIdioma";
import type { Diccionario } from "@/i18n/tipos";
import { CODIGOS, IDIOMAS, type Idioma } from "@/i18n/config";

const link = "inline-flex min-h-11 items-center opacity-70 transition-opacity hover:opacity-100";

/**
 * Menú flotante. En escritorio, sin barra: mix-blend-difference lo deja legible encima de fotos.
 * En móvil la columna es estrecha y el menú acababa pisando el texto al hacer scroll, así que
 * lleva un fondo propio translúcido y se aparta de la muesca (safe-area).
 */
export default function Nav({ t, idioma }: { t: Diccionario; idioma: Idioma }) {
  return (
    <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between border-b border-filete bg-tinta/80 px-4 py-1 pt-[max(0.25rem,env(safe-area-inset-top))] text-white backdrop-blur-md sm:px-6 md:border-0 md:bg-transparent md:px-10 md:py-2 md:mix-blend-difference md:backdrop-blur-none">
      <a href="#inicio" className="inline-flex min-h-11 shrink-0 items-center text-sm font-medium tracking-tight">Zexu Guo</a>
      <nav aria-label={t.ui.navPrincipal} className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.12em] sm:gap-8">
        <a href="#trabajo" className={link} data-scramble>{t.ui.nav.trabajo}</a>
        <a href="#sobre-mi" className={`${link} max-[379px]:hidden`} data-scramble>{t.ui.nav.sobreMi}</a>
        <a href="#contacto" className={link} data-scramble>{t.ui.nav.contacto}</a>
        <SelectorIdioma
          actual={idioma}
          etiqueta={t.ui.idioma}
          opciones={CODIGOS.map((c) => ({ codigo: c, nombre: IDIOMAS[c].nombre, html: IDIOMAS[c].html }))}
        />
      </nav>
    </header>
  );
}

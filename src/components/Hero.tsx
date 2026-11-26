import CarruselFondo from "./CarruselFondo";
import HeroFigura from "./HeroFigura";
import { FOTOS } from "@/data/contenido";
import ConAcento from "./ConAcento";
import type { Diccionario } from "@/i18n/tipos";

/**
 * Portada: las portadas de los proyectos girando en carruseles que cubren toda la pantalla,
 * oscurecidas para que mande el centro: el nombre gigante y tu foto en arco.
 */
export default function Hero({ t }: { t: Diccionario }) {
  return (
    <section id="inicio" className="relative h-[100svh] min-h-[600px] overflow-hidden">
      <h1 className="sr-only">Zexu Guo — {t.presentacion.rol}</h1>

      <div className="intro-orbita absolute inset-0">
        <CarruselFondo />
      </div>
      {/* velo: oscurece el carrusel arriba, abajo y en el centro para que el nombre y la foto se lean */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,var(--color-tinta)_0%,rgb(11_11_10/0.35)_28%,rgb(11_11_10/0.35)_72%,var(--color-tinta)_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(42%_50%_at_50%_52%,rgb(11_11_10/0.7),transparent)]" />
      {/* móvil: las etiquetas de arriba caen sobre la primera fila del carrusel; se oscurece esa franja */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[30svh] bg-[linear-gradient(to_bottom,var(--color-tinta)_45%,transparent)] md:hidden" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[24svh] bg-[linear-gradient(to_top,var(--color-tinta)_40%,transparent)] md:hidden" />

      <HeroFigura nombre="Zexu Guo" foto={{ src: FOTOS.eventoRetrato, alt: t.fotos.eventoRetrato.alt }} />

      {/* esquinas */}
      <div className="intro-meta absolute left-4 top-20 sm:left-6 md:left-10 md:top-24">
        <p className="meta !text-papel/70">{t.presentacion.rol}</p>
      </div>
      <div className="intro-meta absolute left-4 top-[6.5rem] sm:left-6 md:left-auto md:right-10 md:top-24">
        <p className="meta inline-flex items-center gap-2 !text-papel">
          <span aria-hidden="true" className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-vivo opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-vivo" />
          </span>
          {t.ui.disponible}
        </p>
      </div>

      <div className="intro-meta absolute bottom-8 left-4 right-4 flex items-end justify-between gap-6 sm:left-6 sm:right-6 md:left-10 md:right-10">
        <p className="max-w-[19rem] text-base leading-snug text-papel md:text-lg">
          <ConAcento texto={t.ui.heroFrase} className="acento text-[1.15em]" />
        </p>
        <a href="#trabajo" data-magnetic className="hidden min-h-11 shrink-0 items-center gap-2 rounded-full bg-papel px-6 text-sm font-medium text-tinta sm:inline-flex">
          {t.ui.verTrabajo} <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}

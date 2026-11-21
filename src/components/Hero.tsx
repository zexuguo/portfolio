import CopyEmail from "./CopyEmail";
import HeroFigura from "./HeroFigura";
import ProyectosOrbita from "./ProyectosOrbita";
import { PRESENTACION, CV_URL } from "@/data/contenido";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900";
const btn = `inline-flex min-h-11 items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition-colors ${focus}`;

/**
 * Bloque 1 (criterio «web inmersiva»): un protagonista a pantalla completa, el nombre gigante
 * detrás y la interfaz pequeña en las esquinas. El escenario es siempre claro (como el fondo del retrato).
 */
export default function Hero() {
  return (
    <section id="presentacion" className="scroll-mt-20">
      <div className="relative h-[100svh] min-h-[560px] overflow-hidden bg-[#efeeea] text-neutral-900">
        <h1 className="sr-only">Zexu Guo — {PRESENTACION.rol}</h1>
        <ProyectosOrbita />
        <HeroFigura nombre="Zexu Guo" />

        {/* esquinas: meta pequeña */}
        <p className="absolute left-4 top-16 font-mono text-xs uppercase tracking-[0.18em] text-neutral-700 sm:left-6 md:left-10 md:top-20">
          {PRESENTACION.rol}
        </p>
        <p className="absolute left-4 top-[5.5rem] inline-flex items-center gap-2 font-mono text-xs text-neutral-700 sm:left-6 md:left-auto md:right-10 md:top-20">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
          Disponible
        </p>

        <div className="absolute bottom-8 left-10 hidden w-[19rem] xl:block">
          <p className="text-lg leading-snug">{PRESENTACION.frase}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href="#proyectos" className={`${btn} bg-neutral-900 text-white hover:bg-neutral-700`}>Ver proyectos</a>
            <CopyEmail className={`${btn} cursor-pointer border border-neutral-900/25 hover:bg-neutral-900/5`} />
          </div>
        </div>
        <ul className="absolute bottom-8 right-10 hidden space-y-1 text-right font-mono text-xs text-neutral-700 xl:block">
          <li>Prácticas / junior remoto</li>
          {PRESENTACION.datos.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <p aria-hidden="true" className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 md:block">
          Desliza ↓
        </p>
      </div>

      {/* debajo del escenario: el texto completo (y en móvil, la frase y los botones) */}
      <div className="mx-auto w-full max-w-[1080px] px-6 pb-8 pt-10 md:pt-16">
        <p className="text-xl leading-snug text-neutral-900 dark:text-neutral-50 xl:hidden">{PRESENTACION.frase}</p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-300 xl:mt-0 md:text-lg">{PRESENTACION.texto}</p>
        <div className="mt-6 flex flex-wrap gap-3 xl:hidden">
          <a href="#proyectos" className={`${btn} bg-neutral-900 text-white dark:bg-neutral-50 dark:text-neutral-900`}>Ver proyectos</a>
          <CopyEmail className={`${btn} cursor-pointer border border-neutral-300 text-neutral-800 dark:border-neutral-700 dark:text-neutral-200`} />
          {CV_URL && <a href={CV_URL} className={`${btn} border border-neutral-300 text-neutral-800 dark:border-neutral-700 dark:text-neutral-200`}>Descargar CV</a>}
        </div>
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-neutral-600 dark:text-neutral-400 xl:hidden">
          {PRESENTACION.datos.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

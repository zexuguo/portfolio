import HeroFigura from "./HeroFigura";
import ProyectosOrbita from "./ProyectosOrbita";
import { PRESENTACION } from "@/data/contenido";

/**
 * Portada: un protagonista a pantalla completa (tu foto), el nombre gigante detrás,
 * los proyectos orbitando y la interfaz pequeña en las esquinas.
 */
export default function Hero() {
  return (
    <section id="inicio" className="relative h-[100svh] min-h-[600px] overflow-hidden">
      <h1 className="sr-only">Zexu Guo — {PRESENTACION.rol}</h1>

      <div className="intro-orbita pointer-events-none absolute inset-0">
        <ProyectosOrbita />
      </div>
      <HeroFigura nombre="Zexu Guo" />

      {/* esquinas */}
      <div className="intro-meta absolute left-4 top-20 sm:left-6 md:left-10 md:top-24">
        <p className="meta">{PRESENTACION.rol}</p>
      </div>
      <div className="intro-meta absolute left-4 top-[6.5rem] sm:left-6 md:left-auto md:right-10 md:top-24">
        <p className="meta inline-flex items-center gap-2 !text-papel">
          <span aria-hidden="true" className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-vivo opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-vivo" />
          </span>
          Disponible
        </p>
      </div>

      <div className="intro-meta absolute bottom-8 left-10 hidden max-w-[19rem] xl:block">
        <p className="text-lg leading-snug text-papel">
          Desarrollador junior. Hago <span className="acento text-xl">aplicaciones web</span> de la base de datos a la pantalla.
        </p>
      </div>
      <div className="intro-meta absolute bottom-8 right-10 hidden text-right xl:block">
        <p className="meta">Prácticas · junior remoto</p>
        <a href="#trabajo" className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-papel px-5 text-sm font-medium text-tinta transition-transform duration-300 hover:scale-[1.03]">
          Ver trabajo <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}

import Pelicula from "./Pelicula";
import Indice from "./Indice";
import ConAcento from "./ConAcento";
import type { Diccionario } from "@/i18n/tipos";
import { dos, proyectos } from "@/lib/proyectos";

/** Bloque 3: los proyectos, para recorrer (tira de película) y para ir al grano (índice). */
export default function Trabajo({ t }: { t: Diccionario }) {
  const lista = proyectos(t);
  return (
    <section id="trabajo" aria-labelledby="trabajo-titulo" className="scroll-mt-16">
      <div className="flex items-end justify-between gap-6 px-4 sm:px-6 md:px-10">
        <h2 id="trabajo-titulo" className="titular" data-reveal>
          <ConAcento texto={t.ui.trabajoTitulo} />
        </h2>
        <a href="#indice" className="meta inline-flex min-h-11 shrink-0 items-center gap-2 hover:!text-papel">
          {t.ui.indice} ({dos(lista.length)}) <span aria-hidden="true">↓</span>
        </a>
      </div>

      <Pelicula proyectos={lista} textos={{ abrir: t.ui.abrir, total: dos(lista.length) }} />

      <div id="indice" className="scroll-mt-20 px-4 pb-24 sm:px-6 md:px-10 md:pb-40">
        <h3 className="meta mb-5">{t.ui.indice}</h3>
        <Indice proyectos={lista} />
        <div className="mt-16 grid gap-6 md:grid-cols-12" data-reveal>
          <h3 className="meta md:col-span-4">{t.ui.tambien}</h3>
          <ul className="space-y-4 md:col-span-8">
            {t.tambien.map((x) => (
              <li key={x} className="text-base leading-relaxed text-papel/75">{x}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

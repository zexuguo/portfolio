import Image from "next/image";
import ConAcento from "./ConAcento";
import { PROYECTOS } from "@/data/proyectos";
import type { Diccionario } from "@/i18n/tipos";
import { rellenar } from "@/i18n";

const dos = (n: number) => String(n).padStart(2, "0");

/**
 * Bloque 3: trabajo seleccionado. Cada proyecto es una fila grande: datos a la izquierda,
 * imagen protagonista a la derecha (se abre al entrar) y el caso de estudio desplegable.
 */
export default function Trabajo({ t }: { t: Diccionario }) {
  const total = dos(PROYECTOS.length);
  return (
    <section id="trabajo" aria-labelledby="trabajo-titulo" className="scroll-mt-16 px-4 pb-24 sm:px-6 md:px-10 md:pb-40">
      <div className="mb-14 flex items-end justify-between gap-6 md:mb-24">
        <h2 id="trabajo-titulo" className="titular" data-reveal>
          <ConAcento texto={t.ui.trabajoTitulo} />
        </h2>
        <p className="meta shrink-0 pb-2">({total})</p>
      </div>

      <ol>
        {PROYECTOS.map((base, i) => {
          const p = { ...base, href: "href" in base ? base.href : undefined, ...t.proyectos[base.id] };
          const [titulo, evento] = p.nombre.split(" · ");
          const k = t.ui.caso;
          const caso = ([[k.problema, p.caso.problema], [k.hice, p.caso.hice], [k.reto, p.caso.reto], [k.resultado, p.caso.resultado]] as const).filter(([, v]) => v);
          return (
            <li key={p.id} className="grid gap-8 border-t border-filete py-10 md:grid-cols-12 md:gap-10 md:py-16">
              <div className="flex flex-col md:sticky md:top-24 md:col-span-4 md:self-start" data-reveal>
                <p className="meta">{dos(i + 1)} / {total}</p>
                <h3 className="mt-5 text-[clamp(2rem,3.4vw,3.25rem)] font-light leading-[1] tracking-[-0.035em]">{titulo}</h3>
                {evento && <p className="acento mt-2 text-xl text-gris">{evento}</p>}
                <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-papel/75">{p.resumen}</p>
                <p className="mt-5 font-mono text-xs leading-relaxed text-gris">{p.stack.join("  ·  ")}</p>
                {p.href && (
                  <a href={p.href} target="_blank" rel="noopener noreferrer" data-magnetic className="group mt-6 inline-flex min-h-11 w-fit items-center gap-2 border-b border-papel/40 text-sm transition-colors hover:border-papel">
                    {t.ui.verEnVivo} <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                  </a>
                )}
              </div>

              <figure className="md:col-span-8">
                {(() => {
                  const img = (
                    <div data-imagen data-tilt className="overflow-hidden rounded-[18px] bg-tinta-2">
                      <Image src={p.imagen} alt={p.alt} width={1280} height={800} unoptimized className="aspect-[16/10] w-full object-cover" />
                    </div>
                  );
                  // con web publicada, la portada entera abre el proyecto
                  return p.href ? (
                    <a href={p.href} target="_blank" rel="noopener noreferrer" data-cursor={t.ui.abrir} aria-label={rellenar(t.ui.abrirEn, { titulo })} className="block rounded-[18px]">{img}</a>
                  ) : img;
                })()}
                <figcaption className="mt-3 font-mono text-xs text-gris">{p.nota}</figcaption>

                {caso.length > 0 && (
                  <details className="group mt-6 border-t border-filete">
                    <summary className="flex min-h-12 cursor-pointer items-center justify-between py-3 text-sm">
                      {t.ui.casoEstudio}
                      <span aria-hidden="true" className="mas text-lg leading-none transition-transform duration-300">+</span>
                    </summary>
                    <dl className="grid gap-x-10 gap-y-6 pb-4 pt-2 sm:grid-cols-2">
                      {caso.map(([k, v]) => (
                        <div key={k}>
                          <dt className="meta">{k}</dt>
                          <dd className="mt-2 text-[15px] leading-relaxed text-papel/80">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </details>
                )}
              </figure>
            </li>
          );
        })}
      </ol>

      <div className="grid gap-6 border-t border-filete pt-10 md:grid-cols-12" data-reveal>
        <h3 className="meta md:col-span-4">{t.ui.tambien}</h3>
        <ul className="space-y-4 md:col-span-8">
          {t.tambien.map((x) => (
            <li key={x} className="text-base leading-relaxed text-papel/75">{x}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

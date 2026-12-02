import ConAcento from "./ConAcento";
import type { Diccionario } from "@/i18n/tipos";

/** Bloque 4: herramientas (cinta en movimiento + lista legible) y formación en filas. */
export default function Herramientas({ t }: { t: Diccionario }) {
  const TECNICO = t.tecnico;
  const todas = TECNICO.stack.flatMap((g) => g.items);
  const mitad = Math.ceil(todas.length / 2);
  const filas = [todas.slice(0, mitad), todas.slice(mitad)];

  return (
    <section id="herramientas" aria-labelledby="herramientas-titulo" className="scroll-mt-16 py-24 md:py-40">
      <div className="px-4 sm:px-6 md:px-10">
        <h2 id="herramientas-titulo" className="titular" data-reveal>
          <ConAcento texto={t.ui.herramientasTitulo} />
        </h2>
        <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-papel/75" data-reveal>{TECNICO.intro}</p>
      </div>

      {/* cinta decorativa: la lista real está debajo */}
      <div aria-hidden="true" className="mt-16 select-none overflow-hidden border-y border-filete py-6 md:mt-24">
        <div className="cinta-envoltura space-y-2">
        {filas.map((fila, f) => (
          <div key={f} className={`flex w-max ${f ? "cinta-inversa" : "cinta"}`}>
            {[0, 1].map((rep) => (
              <div key={rep} className="flex shrink-0 items-center">
                {fila.map((t) => (
                  <span key={t + rep} className="flex items-center whitespace-nowrap text-[clamp(2.5rem,6vw,5.5rem)] font-light leading-[1.1] tracking-[-0.03em]">
                    <span className={f ? "acento text-papel/60" : ""}>{t}</span>
                    <span className="mx-6 text-[0.4em] text-gris md:mx-10">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
      </div>

      <div className="mt-16 grid gap-x-10 gap-y-10 px-4 sm:grid-cols-2 sm:px-6 md:mt-24 md:px-10 lg:grid-cols-3 xl:grid-cols-5">
        {TECNICO.stack.map((g) => (
          <div key={g.grupo} data-reveal>
            <h3 className="meta">{g.grupo}</h3>
            <ul className="mt-4 space-y-1.5 text-base">
              {g.items.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-24 px-4 sm:px-6 md:mt-36 md:px-10">
        <h3 className="meta mb-6">{t.ui.formacion}</h3>
        <ul>
          {TECNICO.formacion.map((f) => (
            <li key={f.titulo} className="grid gap-3 border-t border-filete py-8 md:grid-cols-12 md:gap-10" data-reveal>
              <p className="text-[clamp(1.6rem,2.6vw,2.4rem)] font-light leading-[1.05] tracking-[-0.03em] md:col-span-5">{f.titulo}</p>
              <p className="font-mono text-xs leading-relaxed text-gris md:col-span-3 md:pt-2">{f.lugar}</p>
              {f.texto && <p className="text-base leading-relaxed text-papel/75 md:col-span-4">{f.texto}</p>}
            </li>
          ))}
        </ul>
        <p className="border-t border-filete pt-8 text-base leading-relaxed text-papel/75" data-reveal>{TECNICO.hackathons}</p>
      </div>
    </section>
  );
}

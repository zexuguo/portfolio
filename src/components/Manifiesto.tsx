import { CIFRAS, MANIFIESTO } from "@/data/contenido";

/** Divide el manifiesto en palabras; los tramos entre *asteriscos* van en serif cursiva. */
function palabras(texto: string) {
  const out: { w: string; acento: boolean }[] = [];
  texto.split(/(\*[^*]+\*)/).forEach((tramo) => {
    const acento = tramo.startsWith("*");
    tramo.replace(/\*/g, "").split(/\s+/).filter(Boolean).forEach((w) => out.push({ w, acento }));
  });
  return out;
}

/** Bloque 2: qué hago, dicho en grande (se ilumina palabra a palabra con el scroll) + cifras. */
export default function Manifiesto() {
  return (
    <section id="sobre" aria-labelledby="manifiesto-titulo" className="px-4 py-28 sm:px-6 md:px-10 md:py-44">
      <h2 id="manifiesto-titulo" className="meta mb-10 md:mb-14">(01) — Qué hago</h2>
      <p className="manifiesto max-w-[22ch] text-[clamp(2.1rem,5.6vw,6rem)] font-light leading-[1.02] tracking-[-0.035em]">
        {palabras(MANIFIESTO).map(({ w, acento }, i) => (
          <span key={i} className={`w ${acento ? "acento" : ""}`}>{w} </span>
        ))}
      </p>

      <dl className="mt-24 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-filete pt-10 md:mt-36 md:grid-cols-4">
        {CIFRAS.map((c) => (
          <div key={c.texto} data-reveal>
            <dt className="sr-only">{c.texto}</dt>
            <dd>
              <span data-cuenta={c.n} className="block text-[clamp(3.5rem,8vw,7.5rem)] font-light leading-none tracking-[-0.05em] tabular-nums">
                {c.n}
              </span>
              <span aria-hidden="true" className="mt-3 block max-w-[16ch] text-sm leading-snug text-gris">{c.texto}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

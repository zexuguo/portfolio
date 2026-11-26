import { CIFRAS } from "@/data/contenido";
import type { Diccionario } from "@/i18n/tipos";
import { IDIOMAS, SIN_ESPACIOS, type Idioma } from "@/i18n/config";

/**
 * Divide el manifiesto en palabras; los tramos entre *asteriscos* van en serif cursiva.
 * Chino y japonés no separan palabras con espacios: ahí se trocea con Intl.Segmenter
 * (la puntuación se pega a la palabra anterior para que no empiece una línea).
 */
function palabras(texto: string, idioma: Idioma) {
  const out: { w: string; acento: boolean; espacio: boolean }[] = [];
  const sinEspacios = SIN_ESPACIOS.includes(idioma);
  const seg = sinEspacios ? new Intl.Segmenter(IDIOMAS[idioma].html, { granularity: "word" }) : null;
  texto.split(/(\*[^*]+\*)/).forEach((tramo) => {
    const acento = tramo.startsWith("*");
    const limpio = tramo.replace(/\*/g, "");
    if (!seg) {
      limpio.split(/\s+/).filter(Boolean).forEach((w) => out.push({ w, acento, espacio: true }));
      return;
    }
    for (const { segment, isWordLike } of seg.segment(limpio)) {
      const ultimo = out[out.length - 1];
      // un espacio real (p. ej. «42 Barcelona» dentro del chino) se conserva tras la palabra anterior
      if (!segment.trim()) { if (ultimo) ultimo.espacio = true; continue; }
      if (!isWordLike && ultimo) ultimo.w += segment;
      else out.push({ w: segment, acento, espacio: false });
    }
  });
  return out;
}

/** Bloque 2: qué hago, dicho en grande (se ilumina palabra a palabra con el scroll) + cifras. */
export default function Manifiesto({ t, idioma }: { t: Diccionario; idioma: Idioma }) {
  return (
    <section id="sobre" aria-labelledby="manifiesto-titulo" className="px-4 py-28 sm:px-6 md:px-10 md:py-44">
      <h2 id="manifiesto-titulo" className="meta mb-10 md:mb-14">{t.ui.queHago}</h2>
      <p className="manifiesto max-w-[22ch] text-[clamp(2.1rem,5.6vw,6rem)] font-light leading-[1.02] tracking-[-0.035em]">
        {palabras(t.manifiesto, idioma).map(({ w, acento, espacio }, i) => (
          <span key={i} className={`w ${acento ? "acento" : ""}`}>{w}{espacio ? " " : ""}</span>
        ))}
      </p>

      <dl className="mt-24 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-filete pt-10 md:mt-36 md:grid-cols-4">
        {CIFRAS.map((n, i) => ({ n, texto: t.cifras[i] })).map((c) => (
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

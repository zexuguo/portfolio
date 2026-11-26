import Image from "next/image";
import PilaFotos from "./PilaFotos";
import ConAcento from "./ConAcento";
import { FOTOS } from "@/data/contenido";
import type { Diccionario } from "@/i18n/tipos";
import { rellenar } from "@/i18n";

/** Bloque 5: quién hay detrás, con fotos reales. */
export default function SobreMi({ t }: { t: Diccionario }) {
  const SOBRE_MI = t.sobreMi;
  return (
    <section id="sobre-mi" aria-labelledby="sobre-titulo" className="scroll-mt-16 px-4 py-24 sm:px-6 md:px-10 md:py-40">
      <h2 id="sobre-titulo" className="titular" data-reveal>
        <ConAcento texto={t.ui.sobreTitulo} />
      </h2>

      <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <PilaFotos
            fotos={[
              { src: FOTOS.perfil, ...t.fotos.perfil, pos: "50% 25%" },
              { src: FOTOS.evento, ...t.fotos.evento, pos: "38% 40%" },
            ]}
            textos={{ arrastra: t.ui.arrastra, siguiente: t.ui.siguienteFoto }}
          />
        </div>

        <div className="flex flex-col md:col-span-6 md:col-start-7">
          <p className="text-[clamp(1.9rem,3.6vw,3.4rem)] font-light leading-[1.05] tracking-[-0.035em]" data-reveal>
            <ConAcento texto={t.ui.sobreFrase} />
          </p>
          <p className="mt-8 text-lg leading-relaxed text-papel/75" data-reveal>{SOBRE_MI.texto}</p>

          <div className="mt-14 grid gap-12 sm:grid-cols-2">
            <div data-reveal>
              <h3 className="meta">{t.ui.fuera}</h3>
              <ul className="mt-5 space-y-4">
                {SOBRE_MI.intereses.map((i) => (
                  <li key={i.titulo}>
                    <p>{i.titulo}</p>
                    <p className="text-sm text-gris">{i.texto}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal>
              <h3 className="meta">{t.ui.ahoraMismo}</h3>
              <ul className="mt-5 space-y-3">
                {SOBRE_MI.ahora.map((a) => (
                  <li key={a} className="flex gap-3 text-[15px] leading-snug text-papel/85">
                    <span aria-hidden="true" className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-papel/60" />
                    {a}
                  </li>
                ))}
              </ul>
              <p className="mt-5 font-mono text-xs text-gris">{rellenar(t.ui.actualizado, { fecha: SOBRE_MI.fecha })}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-24 grid items-end gap-8 md:mt-40 md:grid-cols-12 md:gap-10">
        <p className="text-[clamp(1.6rem,2.8vw,2.6rem)] font-light leading-[1.08] tracking-[-0.03em] md:col-span-4" data-reveal>
          <ConAcento texto={t.ui.hackathonsFrase} />
        </p>
        <figure className="md:col-span-8 md:col-start-5">
          <div data-imagen data-tilt className="overflow-hidden rounded-[18px] bg-tinta-2">
            <Image src={FOTOS.pitch} alt={t.fotos.pitch.alt} width={1600} height={1200} unoptimized className="aspect-[4/3] w-full object-cover md:aspect-[16/10]" />
          </div>
          <figcaption className="mt-3 font-mono text-xs text-gris">{t.fotos.pitch.pie}</figcaption>
        </figure>
      </div>
    </section>
  );
}

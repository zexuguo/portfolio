import Image from "next/image";
import { FOTOS, SOBRE_MI } from "@/data/contenido";

/** Bloque 5: quién hay detrás, con fotos reales. */
export default function SobreMi() {
  return (
    <section id="sobre-mi" aria-labelledby="sobre-titulo" className="scroll-mt-16 px-4 py-24 sm:px-6 md:px-10 md:py-40">
      <h2 id="sobre-titulo" className="titular" data-reveal>
        Quién hay <span className="acento">detrás</span>
      </h2>

      <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-10">
        <figure className="md:col-span-5">
          <div data-imagen className="overflow-hidden rounded-[18px] bg-tinta-2">
            <Image src={FOTOS.perfil.src} alt={FOTOS.perfil.alt} width={800} height={800} unoptimized className="aspect-[4/5] w-full object-cover object-top" />
          </div>
          <figcaption className="mt-3 font-mono text-xs text-gris">{FOTOS.perfil.pie}</figcaption>
        </figure>

        <div className="flex flex-col md:col-span-6 md:col-start-7">
          <p className="text-[clamp(1.9rem,3.6vw,3.4rem)] font-light leading-[1.05] tracking-[-0.035em]" data-reveal>
            Del hardware y las redes <span className="acento">al software.</span>
          </p>
          <p className="mt-8 text-lg leading-relaxed text-papel/75" data-reveal>{SOBRE_MI.texto}</p>

          <div className="mt-14 grid gap-12 sm:grid-cols-2">
            <div data-reveal>
              <h3 className="meta">Fuera de la pantalla</h3>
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
              <h3 className="meta">Ahora mismo</h3>
              <ul className="mt-5 space-y-3">
                {SOBRE_MI.ahora.map((a) => (
                  <li key={a} className="flex gap-3 text-[15px] leading-snug text-papel/85">
                    <span aria-hidden="true" className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-papel/60" />
                    {a}
                  </li>
                ))}
              </ul>
              <p className="mt-5 font-mono text-xs text-gris">Actualizado en {SOBRE_MI.actualizado}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-24 grid items-end gap-8 md:mt-40 md:grid-cols-12 md:gap-10">
        <p className="text-[clamp(1.6rem,2.8vw,2.6rem)] font-light leading-[1.08] tracking-[-0.03em] md:col-span-4" data-reveal>
          Aprendo mejor <span className="acento">con un plazo</span> y un equipo: por eso voy a hackathons.
        </p>
        {/* foto de 800 px: como mucho 7/12 del ancho para que no se vea borrosa */}
        <figure className="md:col-span-7 md:col-start-6">
          <div data-imagen className="overflow-hidden rounded-[18px] bg-tinta-2">
            <Image src={FOTOS.pitch.src} alt={FOTOS.pitch.alt} width={800} height={600} unoptimized className="aspect-[4/3] w-full object-cover" />
          </div>
          <figcaption className="mt-3 font-mono text-xs text-gris">{FOTOS.pitch.pie}</figcaption>
        </figure>
      </div>
    </section>
  );
}

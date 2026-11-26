import CopyEmail from "./CopyEmail";
import Reloj from "./Reloj";
import { CV_URL, EMAIL, GITHUB, LINKEDIN } from "@/data/contenido";

const enlace = "group inline-flex min-h-11 items-center gap-2 border-b border-papel/30 text-base transition-colors hover:border-papel";

/** Bloque 6: contacto en grande y pie con la hora de Barcelona. */
export default function Contacto() {
  return (
    <footer id="contacto" className="scroll-mt-16 px-4 pt-24 sm:px-6 md:px-10 md:pt-40">
      <p className="meta" data-reveal>Busco prácticas o un primer puesto junior en remoto</p>
      <h2 className="mt-8 text-[clamp(4rem,15vw,15rem)] font-light leading-[0.85] tracking-[-0.06em]" data-reveal>
        ¿<span className="acento">Hablamos</span>?
      </h2>

      <a
        href={`mailto:${EMAIL}`}
        data-cursor="Escribir" className="group mt-12 inline-flex min-h-11 max-w-full items-center gap-3 break-all text-[clamp(1.4rem,4vw,3.5rem)] font-light tracking-[-0.03em] md:mt-16"
        data-reveal
      >
        <span className="border-b border-papel/40 transition-colors group-hover:border-papel">{EMAIL}</span>
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
      </a>

      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2" data-reveal>
        <CopyEmail className={`${enlace} cursor-pointer`} />
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" data-magnetic className={enlace}>LinkedIn <span aria-hidden="true">↗</span></a>
        <a href={GITHUB} target="_blank" rel="noopener noreferrer" data-magnetic className={enlace}>GitHub <span aria-hidden="true">↗</span></a>
        {/* vCard: en el móvil abre «Añadir contacto» (útil al llegar desde la pegatina NFC) */}
        <a href="/zexu-guo.vcf" data-magnetic className={enlace}>Guardar contacto <span aria-hidden="true">+</span></a>
        {CV_URL && <a href={CV_URL} className={enlace}>CV <span aria-hidden="true">↓</span></a>}
      </div>

      <div className="mt-28 grid grid-cols-2 items-center gap-6 border-t border-filete py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:mt-40 md:grid-cols-3 md:py-8">
        <p className="meta">© {new Date().getFullYear()} Zexu Guo</p>
        <p className="meta hidden text-center md:block">Barcelona · <Reloj /></p>
        <a href="#inicio" className="meta inline-flex min-h-11 items-center justify-self-end hover:!text-papel" data-scramble>Volver arriba ↑</a>
      </div>
    </footer>
  );
}

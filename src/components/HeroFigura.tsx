"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * Protagonista de la portada: tu foto recortada delante del nombre gigante.
 * La foto se inclina hacia el ratón y se aleja con el scroll; el nombre hace parallax opuesto.
 * Solo transform; con prefers-reduced-motion queda quieta.
 */
export default function HeroFigura({ nombre }: { nombre: string }) {
  const fig = useRef<HTMLDivElement>(null);
  const txt = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const f = fig.current, t = txt.current;
    if (!f || !t) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      const s = Math.min(window.scrollY / window.innerHeight, 1);
      f.style.transform = `translate3d(${x * 14}px, ${s * 80}px, 0) rotateY(${x * 6}deg) rotateX(${-y * 3}deg) scale(${1 - s * 0.06})`;
      t.style.transform = `translate3d(${-x * 22}px, ${s * -60 + -y * 8}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
      kick();
    };
    const onScroll = () => { if (window.scrollY < window.innerHeight * 1.2) { tx += 1e-4; kick(); } };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={txt}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[36svh] select-none whitespace-nowrap text-center text-[21vw] font-light leading-[0.8] tracking-[-0.06em] text-papel will-change-transform md:top-[17svh] md:text-[18.5vw]"
      >
        {/* cada letra sube desde su máscara en la entrada (Motion) */}
        <span className="inline-block overflow-hidden pb-[0.06em] align-top">
          {[...nombre].map((c, i) => (
            <span key={i} className="intro-letra inline-block whitespace-pre">{c}</span>
          ))}
        </span>
      </div>

      {/* halo suave detrás de la cabeza: da profundidad sin añadir color */}
      <div aria-hidden="true" className="intro-foto pointer-events-none absolute left-1/2 top-[58svh] h-[70svh] w-[70svh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(241_239_233/0.10),transparent)]" />

      <div className="intro-foto absolute inset-x-0 bottom-0 flex justify-center [perspective:1200px]">
        <div ref={fig} className="aspect-square h-[min(64svh,125vw)] will-change-transform md:h-[min(72svh,46vw)]">
          <Image
            src="/figura/retrato.webp"
            alt="Foto de Zexu Guo sonriendo"
            width={800}
            height={800}
            priority
            unoptimized
            className="h-full w-full object-contain object-bottom"
          />
        </div>
      </div>
    </>
  );
}

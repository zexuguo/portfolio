"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * Protagonista de la portada (criterio «web inmersiva»): la figura reacciona al ratón
 * (inclinación suave) y al scroll (se aleja). El nombre gigante va detrás con parallax opuesto.
 * Solo transform; con prefers-reduced-motion queda quieta.
 */
export default function HeroFigura({ nombre }: { nombre: string }) {
  const fig = useRef<HTMLDivElement>(null);
  const txt = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const f = fig.current, t = txt.current;
    if (!f || !t) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      const s = Math.min(window.scrollY / window.innerHeight, 1);
      f.style.transform = `translate3d(${x * 14}px, ${s * 60}px, 0) rotateY(${x * 7}deg) rotateX(${-y * 4}deg) scale(${1 - s * 0.08})`;
      t.style.transform = `translate3d(${-x * 22}px, ${s * -40 + -y * 8}px, 0)`;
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
      <p
        ref={txt}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[38svh] select-none whitespace-nowrap text-center font-light leading-[0.8] tracking-[-0.055em] text-neutral-900 will-change-transform text-[22vw] md:top-[19svh] md:text-[19vw]"
      >
        {nombre}
      </p>
      <div className="absolute inset-x-0 bottom-0 flex justify-center [perspective:1200px]">
        <div ref={fig} className="aspect-square h-[min(66svh,125vw)] will-change-transform md:h-[min(72svh,46vw)]">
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

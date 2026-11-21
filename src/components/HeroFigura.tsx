"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { FOTOS } from "@/data/contenido";

/**
 * Centro de la portada: el nombre gigante y tu foto en un marco de arco (sin recortar:
 * una foto real enmarcada se ve más profesional que un recorte casero).
 * El marco se inclina hacia el ratón y el nombre hace parallax opuesto. Solo transform;
 * con prefers-reduced-motion queda quieto.
 */
export default function HeroFigura({ nombre }: { nombre: string }) {
  const fig = useRef<HTMLDivElement>(null);
  const txt = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const f = fig.current, t = txt.current;
    if (!f || !t) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    let px = -9999, py = -9999;

    // Peso variable por letra: las que están cerca del ratón engordan (Geist es variable, 100–900).
    const fino = window.matchMedia("(pointer: fine)").matches;
    const letras = fino ? [...t.querySelectorAll<HTMLElement>(".intro-letra")] : [];
    const peso = letras.map(() => 300);
    const LIGERO = 300, GRUESO = 720, ALCANCE = 260;

    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      const s = Math.min(window.scrollY / window.innerHeight, 1);
      f.style.transform = `translate3d(${x * 10}px, ${s * 60}px, 0) rotateY(${x * 8}deg) rotateX(${-y * 6}deg)`;
      t.style.transform = `translate3d(${-x * 24}px, ${s * -80 + -y * 10}px, 0)`;

      let mueve = Math.abs(tx - x) + Math.abs(ty - y) > 0.001;
      letras.forEach((l, i) => {
        const r = l.getBoundingClientRect();
        const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
        const objetivo = LIGERO + (GRUESO - LIGERO) * Math.exp(-((d / ALCANCE) ** 2));
        peso[i] += (objetivo - peso[i]) * 0.14;
        if (Math.abs(objetivo - peso[i]) > 0.5) mueve = true;
        l.style.fontWeight = String(Math.round(peso[i]));
      });
      raf = mueve ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
      px = e.clientX; py = e.clientY;
      kick();
    };
    const onScroll = () => { if (window.scrollY < window.innerHeight * 1.2) { tx += 1e-4; kick(); } };
    const onLeave = () => { px = py = -9999; kick(); };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointerleave", onLeave);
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
        className="pointer-events-none absolute inset-x-0 top-[24svh] select-none whitespace-nowrap text-center text-[21vw] font-light leading-[0.8] tracking-[-0.06em] text-papel will-change-transform md:top-[18svh] md:text-[18.5vw]"
      >
        {/* cada letra sube desde su máscara en la entrada (Motion) */}
        <span className="inline-block overflow-hidden pb-[0.06em] align-top">
          {[...nombre].map((c, i) => (
            <span key={i} className="intro-letra inline-block whitespace-pre">{c}</span>
          ))}
        </span>
      </div>

      <div className="intro-foto absolute inset-x-0 top-[44svh] flex justify-center [perspective:1400px] md:top-[38svh]">
        <div ref={fig} className="will-change-transform">
          <div className="relative w-[min(56vw,34svh)] overflow-hidden rounded-t-full rounded-b-[22px] bg-tinta-2 shadow-[0_40px_90px_-20px_rgba(0,0,0,0.95)] ring-1 ring-white/15 md:w-[min(22vw,36svh)]">
            <Image
              src={FOTOS.eventoRetrato.src}
              alt={FOTOS.eventoRetrato.alt}
              width={600}
              height={800}
              priority
              unoptimized
              className="aspect-[3/4] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </>
  );
}

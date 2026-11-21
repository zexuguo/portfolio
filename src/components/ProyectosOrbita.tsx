"use client";

import { useEffect, useRef } from "react";
import { PROYECTOS } from "@/data/proyectos";

/**
 * Capturas de los proyectos girando en un anillo 3D detrás de la persona
 * (criterio «web inmersiva», como «Dark Portfolio» de motionsites).
 * Decorativo: los proyectos de verdad están en #proyectos, así que no entra en el tabulador.
 * Solo anima transform (CSS); se pausa fuera de pantalla y queda quieto con reduced-motion.
 */
export default function ProyectosOrbita() {
  const root = useRef<HTMLDivElement>(null);
  const n = PROYECTOS.length;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { el.dataset.visible = e.isIntersecting ? "1" : "0"; });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="orbita pointer-events-none absolute inset-x-0 top-[52svh] flex justify-center [perspective:1400px] md:top-[50svh]"
    >
      <div className="orbita-anillo relative [transform-style:preserve-3d]">
        {PROYECTOS.map((p, i) => (
          <a
            key={p.nombre}
            href="#proyectos"
            tabIndex={-1}
            className="orbita-carta pointer-events-auto absolute left-0 top-0 block overflow-hidden rounded-lg bg-tinta-2 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)] ring-1 ring-white/10"
            style={{ "--a": `${(360 / n) * i}deg` } as React.CSSProperties}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.imagen} alt="" width={960} height={600} loading="eager" decoding="async" className="h-full w-full object-cover" />
          </a>
        ))}
      </div>
    </div>
  );
}

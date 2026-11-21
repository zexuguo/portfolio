/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef } from "react";
import { PROYECTOS } from "@/data/proyectos";

const POR_FILA = 10;
const FILAS = [
  { top: "18%", dur: 70, inversa: false, desfase: 0 },
  { top: "50%", dur: 86, inversa: true, desfase: 3 },
  { top: "82%", dur: 78, inversa: false, desfase: 5 },
];

/**
 * Fondo de la portada: tres carruseles cilíndricos con las portadas de los proyectos que cubren
 * toda la pantalla. Cada fila gira en un sentido; las cartas de atrás no se pintan (backface).
 * Decorativo (aria-hidden): los proyectos de verdad están en #trabajo. Solo anima transform en CSS
 * (va por la GPU), se pausa fuera de pantalla y queda quieto con reduced-motion.
 */
export default function CarruselFondo() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { el.dataset.visible = e.isIntersecting ? "1" : "0"; });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="carrusel pointer-events-none absolute inset-0 overflow-hidden [perspective:1800px]">
      {FILAS.map((f, r) => (
        <div key={r} className="absolute left-1/2 [transform-style:preserve-3d]" style={{ top: f.top }}>
          <div
            className={`carrusel-anillo relative [transform-style:preserve-3d] ${f.inversa ? "carrusel-inverso" : ""}`}
            style={{ animationDuration: `${f.dur}s` }}
          >
            {Array.from({ length: POR_FILA }, (_, i) => {
              const p = PROYECTOS[(i + f.desfase) % PROYECTOS.length];
              return (
                <div
                  key={i}
                  className="carrusel-panel absolute left-0 top-0 overflow-hidden rounded-[14px] bg-tinta-2 ring-1 ring-white/10 [backface-visibility:hidden]"
                  style={{ transform: `rotateY(${(360 / POR_FILA) * i}deg) translateZ(var(--radio))` }}
                >
                  <img src={p.imagen} alt="" width={1280} height={800} decoding="async" className="h-full w-full object-cover" />
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

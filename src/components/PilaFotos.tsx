"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Foto = { src: string; alt: string; pie: string; pos: string };
const GIROS = [-2, 5];
const UMBRAL = 90; // px para lanzar la foto al fondo

/**
 * Pila de fotos reales: arrastra la de arriba (o pulsa «Siguiente») y se va al fondo.
 * Con teclado: el botón hace lo mismo. Con reduced-motion no hay giros ni vuelo.
 */
export default function PilaFotos({ fotos: PILA, textos }: { fotos: Foto[]; textos: { arrastra: string; siguiente: string } }) {
  const [orden, setOrden] = useState(() => PILA.map((_, i) => i));
  const [arrastre, setArrastre] = useState({ x: 0, y: 0, activo: false });
  const [volando, setVolando] = useState<number | null>(null);
  const inicio = useRef({ x: 0, y: 0 });

  const siguiente = (dir = 1) => {
    const arriba = orden[0];
    setVolando(arriba);
    setArrastre({ x: dir * 520, y: -40, activo: false });
    window.setTimeout(() => {
      setOrden((o) => [...o.slice(1), o[0]]);
      setArrastre({ x: 0, y: 0, activo: false });
      setVolando(null);
    }, 320);
  };

  const onDown = (e: React.PointerEvent) => {
    if (volando !== null) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    inicio.current = { x: e.clientX, y: e.clientY };
    setArrastre({ x: 0, y: 0, activo: true });
  };
  const onMove = (e: React.PointerEvent) => {
    if (!arrastre.activo) return;
    setArrastre({ x: e.clientX - inicio.current.x, y: e.clientY - inicio.current.y, activo: true });
  };
  const onUp = () => {
    if (!arrastre.activo) return;
    if (Math.abs(arrastre.x) > UMBRAL) siguiente(Math.sign(arrastre.x));
    else setArrastre({ x: 0, y: 0, activo: false });
  };

  const actual = PILA[orden[0]];

  return (
    <figure className="select-none">
      {/* mx-3 en móvil: la foto de atrás va girada y asomaba 5 px por la derecha de la pantalla */}
      <div className="relative mx-3 aspect-[4/5] md:mx-0" data-cursor={textos.arrastra}>
        {orden.slice().reverse().map((idx) => {
          const pos = orden.indexOf(idx);
          const arriba = pos === 0;
          const f = PILA[idx];
          const t = arriba
            ? `translate3d(${arrastre.x}px, ${arrastre.y}px, 0) rotate(${GIROS[0] + arrastre.x / 18}deg)`
            : `translate3d(${pos * 10}px, ${pos * -10}px, 0) rotate(${GIROS[pos]}deg) scale(${1 - pos * 0.04})`;
          return (
            <div
              key={idx}
              aria-hidden={!arriba}
              onPointerDown={arriba ? onDown : undefined}
              onPointerMove={arriba ? onMove : undefined}
              onPointerUp={arriba ? onUp : undefined}
              onPointerCancel={arriba ? onUp : undefined}
              className={`absolute inset-0 overflow-hidden rounded-[18px] bg-tinta-2 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.9)] ring-1 ring-white/10 motion-reduce:!rotate-0 ${arriba ? "cursor-grab touch-pan-y active:cursor-grabbing" : ""}`}
              style={{
                transform: t,
                transition: arrastre.activo && arriba ? "none" : "transform .5s cubic-bezier(.2,.8,.2,1), opacity .3s",
                opacity: volando === idx ? 0 : 1,
                zIndex: 10 - pos,
              }}
            >
              <Image src={f.src} alt={arriba ? f.alt : ""} fill sizes="(min-width: 768px) 40vw, 90vw" unoptimized draggable={false} className="pointer-events-none object-cover" style={{ objectPosition: f.pos }} />
            </div>
          );
        })}
      </div>
      <div className="mt-5 flex items-center justify-between gap-4">
        <figcaption className="font-mono text-xs text-gris" aria-live="polite">
          {String(orden[0] + 1).padStart(2, "0")} / 0{PILA.length} — {actual.pie}
        </figcaption>
        <button type="button" onClick={() => siguiente(1)} data-magnetic className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-filete px-4 text-sm hover:border-papel/50">
          {textos.siguiente} <span aria-hidden="true">→</span>
        </button>
      </div>
    </figure>
  );
}

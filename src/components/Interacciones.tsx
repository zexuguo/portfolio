"use client";

import { useEffect, useRef } from "react";

const SIGNOS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>";

/**
 * Micro-interacciones de toda la página, con delegación de eventos (un solo bucle rAF):
 *  - Barra de progreso de lectura arriba.
 *  - Cursor seguidor: anillo que crece sobre enlaces y muestra una etiqueta en [data-cursor].
 *  - [data-magnetic]: el elemento se deja atraer por el puntero y vuelve con muelle.
 *  - [data-tilt]: se inclina en 3D hacia el puntero con un brillo que lo sigue (--gx/--gy).
 *  - [data-scramble]: al pasar por encima, las letras se barajan y se recolocan.
 * Solo con ratón (pointer: fine) y movimiento permitido; en táctil o con reduced-motion solo
 * queda la barra de progreso. El cursor del sistema no se oculta nunca.
 */
export default function Interacciones() {
  const barra = useRef<HTMLDivElement>(null);
  const anillo = useRef<HTMLDivElement>(null);
  const etiqueta = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let rafScroll = 0;
    const progreso = () => {
      rafScroll = 0;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (barra.current) barra.current.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
    };
    const onScroll = () => { if (!rafScroll) rafScroll = requestAnimationFrame(progreso); };
    progreso();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const quitarScroll = () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(rafScroll); };

    const fino = window.matchMedia("(pointer: fine)").matches;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const a = anillo.current, et = etiqueta.current;
    if (!fino || quieto || !a || !et) return quitarScroll;

    document.documentElement.classList.add("con-cursor");
    let mx = -100, my = -100, x = -100, y = -100, s = 0, ts = 0, raf = 0;
    let magnetico: HTMLElement | null = null;
    let inclinado: HTMLElement | null = null;

    const soltar = (el: HTMLElement | null, prop: "magnetic" | "tilt") => {
      if (!el) return;
      el.style.transform = "";
      if (prop === "tilt") el.removeAttribute("data-activo");
    };

    const tick = () => {
      x += (mx - x) * 0.22;
      y += (my - y) * 0.22;
      s += (ts - s) * 0.18;
      a.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${s})`;
      raf = Math.abs(mx - x) + Math.abs(my - y) + Math.abs(ts - s) > 0.05 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

    // Decide qué hace el cursor según lo que hay bajo el puntero (al moverlo o al hacer scroll)
    const evaluar = (t: Element | null, cx: number, cy: number) => {
      // cursor: etiqueta > enlace > normal
      const conEtiqueta = t?.closest<HTMLElement>("[data-cursor]");
      const enlace = t?.closest("a, button:not(.fila), summary, [role=button]");
      if (conEtiqueta) { et.textContent = conEtiqueta.dataset.cursor ?? ""; a.dataset.modo = "etiqueta"; ts = 1; }
      else if (enlace) { a.dataset.modo = "enlace"; ts = 1; }
      else { a.dataset.modo = "normal"; ts = 1; }

      // magnético
      const mag = t?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (mag !== magnetico) { soltar(magnetico, "magnetic"); magnetico = mag; }
      if (mag) {
        const r = mag.getBoundingClientRect();
        const dx = cx - (r.left + r.width / 2), dy = cy - (r.top + r.height / 2);
        mag.style.transform = `translate3d(${dx * 0.28}px, ${dy * 0.35}px, 0)`;
      }

      // inclinación con brillo
      const tl = t?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (tl !== inclinado) { soltar(inclinado, "tilt"); inclinado = tl; }
      if (tl) {
        const r = tl.getBoundingClientRect();
        const px = (cx - r.left) / r.width, py = (cy - r.top) / r.height;
        tl.dataset.activo = "1";
        tl.style.setProperty("--gx", `${px * 100}%`);
        tl.style.setProperty("--gy", `${py * 100}%`);
        tl.style.transform = `perspective(1000px) rotateX(${(0.5 - py) * 7}deg) rotateY(${(px - 0.5) * 9}deg) scale(1.01)`;
      }
      kick();
    };
    const onMove = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY;
      evaluar(e.target as Element | null, mx, my);
    };
    // con el ratón quieto, el scroll cambia lo que hay debajo: se vuelve a mirar
    let rafEval = 0;
    const onScrollCursor = () => {
      if (rafEval || mx < 0) return;
      rafEval = requestAnimationFrame(() => { rafEval = 0; evaluar(document.elementFromPoint(mx, my), mx, my); });
    };
    window.addEventListener("scroll", onScrollCursor, { passive: true });
    const onLeave = () => { ts = 0; soltar(magnetico, "magnetic"); soltar(inclinado, "tilt"); magnetico = inclinado = null; kick(); };
    const onDown = () => { ts = 0.8; kick(); };
    const onUp = () => { ts = 1; kick(); };

    // letras que se barajan
    const barajando = new WeakSet<HTMLElement>();
    const onOver = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-scramble]");
      if (!el || barajando.has(el)) return;
      const original = el.dataset.texto ?? el.textContent ?? "";
      el.dataset.texto = original;
      barajando.add(el);
      const inicio = performance.now(), dur = 420;
      const paso = (ahora: number) => {
        const p = Math.min((ahora - inicio) / dur, 1);
        const fijas = Math.floor(p * original.length);
        el.textContent = [...original].map((c, i) => (i < fijas || c === " " ? c : SIGNOS[(Math.random() * SIGNOS.length) | 0])).join("");
        if (p < 1) requestAnimationFrame(paso);
        else { el.textContent = original; barajando.delete(el); }
      };
      requestAnimationFrame(paso);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("pointerover", onOver);
    return () => {
      quitarScroll();
      document.documentElement.classList.remove("con-cursor");
      window.removeEventListener("scroll", onScrollCursor);
      cancelAnimationFrame(rafEval);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerover", onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-50 h-px">
        <div ref={barra} className="h-full origin-left bg-papel/70" style={{ transform: "scaleX(0)" }} />
      </div>
      <div ref={anillo} aria-hidden="true" className="cursor-anillo" data-modo="normal" style={{ transform: "translate3d(-100px,-100px,0) scale(0)" }}>
        <span ref={etiqueta} className="cursor-etiqueta" />
      </div>
    </>
  );
}

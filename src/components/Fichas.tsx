"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Diccionario } from "@/i18n/tipos";
import type { Proyecto } from "@/lib/proyectos";

type Textos = Pick<Diccionario["ui"], "caso" | "verEnVivo" | "cerrar">;

/** Cambia algo del DOM con View Transitions si el navegador las tiene y se permite movimiento. */
function transicion(cambio: () => void) {
  if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    cambio();
    return Promise.resolve();
  }
  const vt = document.startViewTransition(cambio);
  vt.ready.catch(() => {}); // se salta si llega otra a la vez; el cambio se hace igual
  return vt.finished.catch(() => {});
}

/**
 * Fichas de proyecto: una <dialog> a pantalla completa por proyecto. Se abre desde cualquier
 * elemento con data-abrir="<id>" y, si ese elemento tiene imagen, la imagen crece hasta su sitio
 * en la ficha (y vuelve al cerrar). <dialog> ya da el foco atrapado, Esc y devolver el foco.
 */
export default function Fichas({ proyectos, t }: { proyectos: Proyecto[]; t: Textos }) {
  const origen = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const abrir = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const boton = (e.target as Element).closest<HTMLElement>("[data-abrir]");
      const ficha = boton && (document.getElementById(`ficha-${boton.dataset.abrir}`) as HTMLDialogElement | null);
      if (!boton || !ficha || ficha.open) return;
      const desde = boton.querySelector<HTMLElement>("img");
      const hasta = ficha.querySelector<HTMLElement>("img")!;
      origen.current = desde;
      if (desde) desde.style.viewTransitionName = "obra";
      transicion(() => {
        if (desde) { desde.style.viewTransitionName = ""; hasta.style.viewTransitionName = "obra"; }
        ficha.showModal();
        ficha.scrollTop = 0;
      }).then(() => { hasta.style.viewTransitionName = ""; });
    };
    document.addEventListener("click", abrir);
    return () => document.removeEventListener("click", abrir);
  }, []);

  const cerrar = (ficha: HTMLDialogElement) => {
    const img = ficha.querySelector<HTMLElement>("img")!;
    const vuelve = origen.current;
    if (vuelve) img.style.viewTransitionName = "obra";
    transicion(() => {
      img.style.viewTransitionName = "";
      if (vuelve) vuelve.style.viewTransitionName = "obra";
      ficha.close();
    }).then(() => { if (vuelve) vuelve.style.viewTransitionName = ""; });
  };

  return proyectos.map((p) => {
    const caso = (["problema", "hice", "reto", "resultado"] as const).filter((k) => p.caso[k]);
    return (
      <dialog
        key={p.id}
        id={`ficha-${p.id}`}
        aria-labelledby={`ficha-${p.id}-titulo`}
        className="ficha"
        onCancel={(e) => { e.preventDefault(); cerrar(e.currentTarget); }}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between bg-tinta px-4 py-1 pt-[max(0.25rem,env(safe-area-inset-top))] sm:px-6 md:px-10">
          <p className="meta">{p.numero}</p>
          <button type="button" onClick={(e) => cerrar(e.currentTarget.closest("dialog")!)} className="meta -mr-3 inline-flex min-h-11 items-center gap-2 px-3 !text-papel hover:!text-gris">
            {t.cerrar} <span aria-hidden="true" className="text-base leading-none">×</span>
          </button>
        </div>

        <div className="grid gap-8 px-4 pb-16 pt-2 sm:px-6 md:px-10 lg:grid-cols-12 lg:gap-12">
          <figure className="lg:sticky lg:top-16 lg:col-span-7 lg:self-start">
            <Image src={p.imagen} alt={p.alt} width={1600} height={1000} unoptimized className="aspect-[16/10] w-full rounded-[10px] object-cover" />
            <figcaption className="mt-3 text-xs leading-relaxed text-gris">{p.nota}</figcaption>
          </figure>

          <div className="lg:col-span-5">
            <h2 id={`ficha-${p.id}-titulo`} className="text-[clamp(2rem,3.4vw,3.25rem)] font-light leading-[1.02] tracking-[-0.035em]">{p.titulo}</h2>
            {p.evento && <p className="acento mt-2 text-xl leading-snug text-gris">{p.evento}</p>}
            <p className="mt-6 text-lg leading-relaxed">{p.resumen}</p>
            {p.href && (
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-papel px-5 text-sm text-tinta transition-opacity hover:opacity-80">
                {t.verEnVivo} <span aria-hidden="true">↗</span>
              </a>
            )}
            <p className="mt-8 font-mono text-xs leading-relaxed text-gris">{p.stack.join(", ")}</p>
            <dl className="mt-8">
              {caso.map((k) => (
                <div key={k} className="border-t border-filete py-5">
                  <dt className="text-sm text-gris">{t.caso[k]}</dt>
                  <dd className="mt-1.5 text-base leading-relaxed">{p.caso[k]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </dialog>
    );
  });
}

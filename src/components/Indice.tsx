"use client";

import type { PointerEvent } from "react";
import type { Proyecto } from "@/lib/proyectos";

/** ¿El puntero cruza el borde de arriba o el de abajo? */
const lado = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  return e.clientY < r.top + r.height / 2 ? "arriba" : "abajo";
};

/**
 * Índice de proyectos. Al pasar el ratón, una barra clara entra por el lado por el que llegas y
 * sale por el que te vas, así que entre filas parece una sola barra que te sigue. Es una copia
 * invertida de la fila recortada con clip-path: el texto cambia de color justo en el borde.
 */
export default function Indice({ proyectos }: { proyectos: Proyecto[] }) {
  const entrar = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const capa = e.currentTarget.querySelector<HTMLElement>(".fila-capa")!;
    capa.style.transition = "none";
    capa.dataset.lado = lado(e);
    delete capa.dataset.si;
    void capa.offsetHeight; // aplica el punto de partida antes de animar
    capa.style.transition = "";
    capa.dataset.si = "";
  };
  const salir = (e: PointerEvent<HTMLElement>) => {
    const capa = e.currentTarget.querySelector<HTMLElement>(".fila-capa")!;
    capa.dataset.lado = lado(e);
    delete capa.dataset.si;
  };

  return (
    <ol className="border-b border-filete">
      {proyectos.map((p) => {
        const contenido = (
          <>
            <span className="meta tabular-nums">{p.numero}</span>
            <span className="fila-titulo">{p.titulo}</span>
            <span className="fila-evento">{p.evento ?? p.stack.slice(0, 2).join(", ")}</span>
            <span aria-hidden="true" className="text-lg leading-none">+</span>
          </>
        );
        return (
          <li key={p.id} className="border-t border-filete">
            <button type="button" data-abrir={p.id} onPointerEnter={entrar} onPointerLeave={salir} className="fila">
              <span className="fila-cont">{contenido}</span>
              <span aria-hidden="true" className="fila-cont fila-capa" data-lado="abajo">{contenido}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

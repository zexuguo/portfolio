"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { COOKIE_IDIOMA } from "@/i18n/config";

type Opcion = { codigo: string; nombre: string; html: string };

/** Recuerda el idioma elegido un año (el proxy lo usa al entrar por «/»). */
function recordar(codigo: string) {
  document.cookie = `${COOKIE_IDIOMA}=${codigo}; path=/; max-age=31536000; samesite=lax`;
}

/**
 * Botón «ES ▾» en el menú y lista de idiomas. La lista se pinta fuera del <header> (portal):
 * el menú usa mix-blend-difference en escritorio y un panel opaco dentro se vería invertido.
 * Al elegir, guarda la cookie (el proxy la respeta en la próxima visita a «/») y va a /<código>
 * conservando la sección (#trabajo…). Teclado: Esc cierra y devuelve el foco al botón.
 */
export default function SelectorIdioma({ actual, etiqueta, opciones }: { actual: string; etiqueta: string; opciones: Opcion[] }) {
  const [abierto, setAbierto] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!abierto) return;
    panel.current?.querySelector<HTMLElement>("[aria-current='true']")?.focus();
    const fuera = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !boton.current?.contains(t)) setAbierto(false);
    };
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setAbierto(false); boton.current?.focus(); }
    };
    document.addEventListener("pointerdown", fuera);
    document.addEventListener("keydown", tecla);
    return () => { document.removeEventListener("pointerdown", fuera); document.removeEventListener("keydown", tecla); };
  }, [abierto]);

  const elegir = (e: React.MouseEvent<HTMLAnchorElement>, codigo: string) => {
    recordar(codigo);
    if (codigo === actual) { e.preventDefault(); setAbierto(false); return; }
    e.currentTarget.href = `/${codigo}${window.location.hash}`;
  };

  return (
    <>
      <button
        ref={boton}
        type="button"
        aria-expanded={abierto}
        aria-controls={abierto ? id : undefined}
        aria-label={`${etiqueta}: ${opciones.find((o) => o.codigo === actual)?.nombre ?? actual}`}
        onClick={() => setAbierto((a) => !a)}
        className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 uppercase opacity-70 transition-opacity hover:opacity-100 aria-expanded:opacity-100"
      >
        {actual}
        <span aria-hidden="true" className={`text-[9px] transition-transform duration-200 ${abierto ? "rotate-180" : ""}`}>▾</span>
      </button>
      {abierto && createPortal(
        <div
          ref={panel}
          id={id}
          className="fixed right-3 top-[calc(max(0.25rem,env(safe-area-inset-top))+3.25rem)] z-40 w-52 origin-top-right rounded-2xl border border-filete bg-tinta-2/95 p-1.5 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md sm:right-5 md:right-8 md:top-16"
        >
          <p className="meta px-3 pb-1 pt-2">{etiqueta}</p>
          <ul>
            {opciones.map((o) => (
              <li key={o.codigo}>
                <a
                  href={`/${o.codigo}`}
                  hrefLang={o.html}
                  lang={o.html}
                  aria-current={o.codigo === actual ? "true" : undefined}
                  onClick={(e) => elegir(e, o.codigo)}
                  className="flex min-h-11 items-center justify-between rounded-xl px-3 text-[15px] text-papel/80 transition-colors hover:bg-white/5 hover:text-papel aria-[current=true]:text-papel"
                >
                  {o.nombre}
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-gris">
                    {o.codigo === actual ? "✓" : o.codigo}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>,
        document.body,
      )}
    </>
  );
}

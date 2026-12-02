"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Proyecto } from "@/lib/proyectos";

const limitar = (v: number) => Math.min(Math.max(v, 0), 1);
const suave = (v: number) => v * v * v * (v * (v * 6 - 15) + 10);

const mezcla = (a: number, b: number, k: number) => a + (b - a) * k;

/**
 * Sección de proyectos. Dos momentos:
 *  1. Llegada (2,4 s, una vez): las imágenes salen una a una en anillo, se juntan en un montón y
 *     se despliegan en la tira.
 *  2. Scroll: el proyecto enfocado va grande entre las esquinas de encuadre y los demás se alejan
 *     pequeños y desenfocados. Los datos aparecen a los lados cuando la imagen se para.
 *
 * El scroll es el de siempre (la escena es `sticky`), nunca se bloquea. La llegada no es una escena
 * aparte: es una mezcla (`intro.k`) entre el anillo y la posición que toca según el scroll, así que
 * si sigues bajando a mitad de animación encaja sola. La tira espera además ENTRADA de scroll antes
 * de empezar a moverse, para que dé tiempo a verla. Si se llega de un salto (enlace), no hay llegada.
 *
 * Entre dos proyectos hay una meseta (`suave`): se está más tiempo mirando que en tránsito. Con
 * ratón, al soltar se coloca en el más cercano.
 *
 * Sin JavaScript o con prefers-reduced-motion se ve como una cuadrícula normal (CSS por defecto);
 * la versión animada solo existe dentro de html.anima.
 */
const ENTRADA = 0.5; // en pantallas; el mismo valor que en globals.css (.pelicula, 50svh)

export default function Pelicula({ proyectos, textos }: { proyectos: Proyecto[]; textos: { abrir: string; total: string } }) {
  const raiz = useRef<HTMLDivElement>(null);
  const viaje = useRef<ScrollTrigger | null>(null);
  const n = proyectos.length;

  useEffect(() => {
    const el = raiz.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add({ si: "(prefers-reduced-motion: no-preference)", raton: "(pointer: fine)" }, (ctx) => {
      const { si, raton } = ctx.conditions as { si: boolean; raton: boolean };
      if (!si) return;
      const fotos = [...el.querySelectorAll<HTMLElement>(".pelicula-foto")];
      const datos = [...el.querySelectorAll<HTMLElement>(".pelicula-datos")];
      const marco = el.querySelector<HTMLElement>(".pelicula-marco")!;
      const escena = el.querySelector<HTMLElement>(".pelicula-escena")!;
      let alto = 0, radio = 0, estrecho = false, actual = -1, progreso = 0;
      // r: radio del anillo (1 → 0 = montón) · giro: rotación del anillo · k: 0 = anillo, 1 = tira
      const intro = { r: 1, giro: 0, k: 0 };
      const salida = fotos.map(() => ({ v: 0 })); // opacidad de cada imagen al ir saliendo

      const pintar = () => {
        const bruto = progreso * (n - 1);
        const base = Math.min(Math.floor(bruto), n - 2);
        const pos = base + suave(bruto - base);
        const enfocado = Math.round(pos);
        const PEQUE = 0.2, hueco = estrecho ? 14 : 18;

        // encuadre y textos entran al final, cuando la imagen casi ha llegado
        const montada = limitar((intro.k - 0.8) / 0.2);
        marco.style.opacity = montada.toFixed(2);
        marco.style.scale = mezcla(1.12, 1, montada).toFixed(3);

        fotos.forEach((f, i) => {
          const d = i - pos, a = Math.abs(d), signo = Math.sign(d);
          const cerca = suave(limitar(a)), lejos = Math.max(a - 1, 0);
          const escala = a <= 1 ? 1 + (PEQUE - 1) * cerca : PEQUE * 0.9 ** lejos;
          // del centro al primer puesto de la fila, y de ahí en pasos iguales
          const primero = alto / 2 + hueco + (alto * PEQUE) / 2;
          const y = a <= 1 ? primero * a : primero + lejos * (alto * PEQUE * 0.92 + hueco * 0.7);
          // en estrecho, debajo solo cabe una: más abajo está el texto
          const opTira = limitar(1 - lejos * (estrecho ? (d > 0 ? 1.4 : 0.75) : 0.27));

          const ang = (i / n) * Math.PI * 2 - Math.PI / 2 + intro.giro;
          const px = mezcla(Math.cos(ang) * radio * intro.r, 0, intro.k);
          const py = mezcla(Math.sin(ang) * radio * intro.r, y * signo, intro.k);
          const ps = mezcla(PEQUE, escala, intro.k);
          const op = mezcla(salida[i].v, opTira, intro.k);
          f.style.transform = `translate3d(calc(-50% + ${px.toFixed(1)}px), calc(-50% + ${py.toFixed(1)}px), 0) scale(${ps.toFixed(4)})`;
          f.style.opacity = op.toFixed(2);
          f.style.zIndex = String(50 - Math.round(a * 4));
          // lo que la tira no enseña tampoco recibe el foco (durante la llegada solo se apaga la opacidad)
          f.style.visibility = opTira <= 0.01 && intro.k === 1 ? "hidden" : "visible";
          // el desenfoque va por niveles en CSS: no se recalcula el filtro en cada fotograma
          const nivel = String(intro.k < 0.6 ? 0 : Math.min(Math.round(lejos), 3));
          if (f.dataset.lejos !== nivel) f.dataset.lejos = nivel;

          const visto = limitar(1 - a * 4) * montada;
          datos[i].style.opacity = visto.toFixed(2);
          datos[i].style.visibility = visto ? "visible" : "hidden";
        });

        if (enfocado !== actual) {
          fotos[actual]?.removeAttribute("data-enfocado");
          fotos[enfocado].setAttribute("data-enfocado", "");
          actual = enfocado;
        }
      };

      const st = ScrollTrigger.create({
        trigger: el, start: () => `top+=${window.innerHeight * ENTRADA} top`, end: "bottom bottom", invalidateOnRefresh: true,
        onUpdate: (s) => { progreso = s.progress; pintar(); },
        onRefresh: (s) => {
          alto = marco.offsetHeight;
          radio = Math.min(escena.offsetWidth, escena.offsetHeight) * 0.33;
          estrecho = window.innerWidth < 1024;
          progreso = s.progress;
          pintar();
        },
        snap: raton
          ? { snapTo: 1 / (n - 1), directional: true, inertia: false, delay: 0.12, duration: { min: 0.25, max: 0.6 }, ease: "power2.inOut" }
          : undefined,
      });
      viaje.current = st;

      // No se pulsa nada mientras las imágenes vuelan
      escena.dataset.llegando = "";
      const listo = () => { delete escena.dataset.llegando; };
      const llegada = gsap.timeline({ paused: true, onUpdate: pintar, onComplete: listo })
        .to(salida, { v: 1, duration: 0.25, stagger: 0.07, ease: "none" }, 0)
        .to(intro, { giro: 0.9, duration: 1.5, ease: "power1.inOut" }, 0)
        .to(intro, { r: 0, duration: 0.6, ease: "power3.inOut" }, 0.9)
        .to(intro, { k: 1, duration: 0.95, ease: "power3.inOut" }, 1.45);
      const aviso = ScrollTrigger.create({
        trigger: el, start: "top 30%", once: true,
        onEnter: () => {
          // llegada normal: el borde de la escena anda cerca; más arriba = salto por un enlace
          if (el.getBoundingClientRect().top < -window.innerHeight * ENTRADA) llegada.progress(1);
          else llegada.play();
        },
      });

      return () => {
        aviso.kill();
        llegada.kill();
        listo();
        marco.removeAttribute("style");
        st.kill();
        viaje.current = null;
        [...fotos, ...datos].forEach((x) => { x.removeAttribute("style"); x.removeAttribute("data-enfocado"); });
      };
    });
    return () => mm.revert();
  }, [n]);

  /** Lleva la tira hasta el proyecto i (clic en una pequeña o foco con el tabulador). */
  const irA = (i: number, salto: ScrollBehavior) => {
    const st = viaje.current;
    if (st) window.scrollTo({ top: st.start + ((st.end - st.start) * i) / (n - 1), behavior: salto });
  };

  return (
    <div ref={raiz} className="pelicula" style={{ "--n": n } as React.CSSProperties}>
      <div className="pelicula-escena">
        <div aria-hidden="true" className="pelicula-marco"><i /><i /><i /><i /></div>
        <ol>
          {proyectos.map((p, i) => (
            <li key={p.id}>
              <button
                type="button"
                data-abrir={p.id}
                data-cursor={textos.abrir}
                aria-label={`${textos.abrir}: ${p.titulo}`}
                className="pelicula-foto"
                onClick={(e) => {
                  // una pequeña no se abre: primero viene al centro
                  if (viaje.current && !e.currentTarget.hasAttribute("data-enfocado")) {
                    e.preventDefault(); // Fichas no la abre
                    irA(i, "smooth");
                  }
                }}
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible") && !e.currentTarget.hasAttribute("data-enfocado")) irA(i, "instant");
                }}
              >
                <Image src={p.imagen} alt={p.alt} width={1600} height={1000} unoptimized />
              </button>
              <div className="pelicula-datos">
                <div className="pelicula-izq">
                  <p className="meta">{p.numero}/{textos.total}</p>
                  <h3 className="mt-2 text-[clamp(1.5rem,2vw,2rem)] font-light leading-[1.05] tracking-[-0.035em]">{p.titulo}</h3>
                  {p.evento && <p className="acento mt-1.5 text-lg leading-snug text-gris">{p.evento}</p>}
                </div>
                <div className="pelicula-der">
                  <p className="text-[15px] leading-relaxed text-papel/80">{p.resumen}</p>
                  <p className="pelicula-stack mt-3 font-mono text-xs leading-relaxed text-gris">{p.stack.join(", ")}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

// Piezas comunes de la serie de láminas: misma peana, misma cámara, misma escala para los 8 proyectos.
// Kit isométrico: ./kit (MIT, de la skill «anatomy»).
import * as k from "./kit/iso-kit.mjs";
import * as G from "./kit/lathe.mjs";
export { k, G };

export const W = 640, H = 400;
// La peana: igual en todas las láminas (como peanas idénticas en una sala de museo).
export const PEANA = { x: -110, y: -96, w: 220, d: 192, r: 10 };
export const ALTO_MAX = 172;
// Una sola cámara para toda la serie: misma escala y mismo ángulo.
export const P = k.fitProjection([...k.boxCorners(PEANA, -16, 0), [PEANA.x, PEANA.y, ALTO_MAX], [PEANA.x + PEANA.w, PEANA.y, ALTO_MAX]], W, H, { pad: 4, azimuth: 40, elevation: 32 });

export const at = (p) => k.iso(p, P);
export const S = (paths, style) => k.solidSvg(paths, style);
export const L = (d, style) => k.lineSvg(d, style);
export const D = (pts, style) => k.dotsSvg(pts, style);
export const orden = (lista, f) => [...lista].sort((a, b) => k.depthOf(f(a), P) - k.depthOf(f(b), P));
export const halo = (plan, z, blur = 6) => `<path class="iso-halo" d="${k.haloOf(plan, z, 0.1, P)}" style="filter:blur(${blur}px)"/>`;

/** La peana con patas, ranura, tornillos, regla grabada y placa de identificación. */
export function peana({ huella } = {}) {
  const B = PEANA, o = [`<path class="iso-halo" d="${k.haloOf(B, -16, 16, P)}"/>`];
  for (const [x, y] of orden(k.corners(B, 18), ([x, y]) => [x, y, 0])) {
    o.push(S(k.cylinder(x, y, 8, -16, 2, P, 28), { tone: "lo" }), S(k.cylinder(x, y, 6, -14, 4, P, 28), { tone: "mid" }));
  }
  o.push(S(k.slabOf(B, -10, 10, P, 8, 1.6), { tone: "mid" }));
  o.push(L(k.planOutline(k.insetPlan(B, 6), 0, P), { tone: "lo" }));
  const t = k.corners(B, 11);
  o.push(L(t.map(([x, y]) => k.ring(x, y, 2.4, 0, P, 16)).join(""), { tone: "lo" }), D(t.map(([x, y]) => at([x, y, 0])), { size: 0.6, tone: "hi" }));
  const regla = { x: B.x + 16, y: B.y + B.d - 17, w: B.w - 32, d: 8, r: 1 };
  o.push(S(k.slabOf(regla, 0, 0.6, P, 3), { tone: "lo", crease: "none" }));
  const tk = k.topTicks(regla.x + 4, regla.x + regla.w - 4, 4, 5, regla.y + 0.8, 0.6, [2.2, 4], P);
  o.push(L(tk.minor, { tone: "lo" }), L(tk.major, { tone: "mid" }));
  const placa = { x: B.x + B.w - 52, y: B.y + 12, w: 38, d: 18, r: 1.5 };
  o.push(S(k.slabOf(placa, 0, 0.8, P, 4), { tone: "lo", crease: "none" }));
  for (let i = 0; i < 3; i++) o.push(L(k.lineOnTop([placa.x + 5, placa.y + 5 + i * 4], [placa.x + placa.w - 5 - i * 7, placa.y + 5 + i * 4], 0.8, P), { tone: "lo", free: true }));
  o.push(D(k.corners(placa, 2).map(([x, y]) => at([x, y, 0.8])), { size: 0.45 }));
  if (huella) o.push(L(k.planOutline(huella, 0, P, 8), { tone: "faint" }));
  return o.join("");
}

/** Colores de la lámina a partir del fondo: caras = fondo aclarado, sombras = fondo oscurecido, tinta casi negra. */
export function temaCss(fondo) {
  const m = (a, b, p) => `color-mix(in oklab, ${a} ${p}%, ${b})`;
  const T = "#1b1a17", B = "#ffffff";
  return `.iso[data-theme="light"]{
  --anatomy-paper:${m(fondo, B, 62)};--anatomy-face:${m(fondo, B, 40)};--anatomy-top:${m(fondo, B, 30)};
  --anatomy-shade-0:${m(fondo, T, 78)};--anatomy-shade-1:${m(fondo, B, 88)};--anatomy-shade-2:${m(fondo, B, 72)};--anatomy-shade-3:${m(fondo, B, 55)};
  --anatomy-lit-top:${m(fondo, B, 18)};--anatomy-lit-shade:${m(fondo, B, 45)};
  --anatomy-hi:${T};--anatomy-mid:${m(T, fondo, 62)};--anatomy-lo:${m(T, fondo, 40)};--anatomy-faint:${m(T, fondo, 20)};--anatomy-lit:${T};
  --anatomy-halo:${m(fondo, T, 30)};--anatomy-halo-opacity:.5;--anatomy-dot:${T};--anatomy-weight:1.6px;
  --anatomy-mono:"DejaVu Sans Mono",ui-monospace,monospace}`;
}

/** Composición de cartel: fondo plano, retícula de 8 columnas, número de serie gigante y etiquetas técnicas. */
export function lamina({ fondo, numero, nombre, datos, body, css = "" }) {
  const svg = k.figureSvg({ width: W, height: H, standalone: "light", label: `${nombre}: ${datos.join(", ")}`, body });
  const tinta = "#1b1a17";
  return `<!doctype html><meta charset="utf-8"><style>
*{margin:0;box-sizing:border-box}
html,body{width:1600px;height:1000px;overflow:hidden;background:${fondo};font-family:"Geist","Inter","DejaVu Sans",sans-serif}
.reticula{position:absolute;inset:0;background-image:linear-gradient(90deg,color-mix(in oklab,${tinta} 9%,transparent) 1px,transparent 1px);background-size:200px 100%}
.figura{position:absolute;left:356px;top:34px;width:1216px;height:760px}
.figura svg{width:100%;height:100%}
.num{position:absolute;left:46px;bottom:-62px;font-size:380px;line-height:1;font-weight:200;letter-spacing:-.07em;color:${tinta}}
.eti{position:absolute;left:64px;top:60px;font:500 19px/1.55 "DejaVu Sans Mono",monospace;letter-spacing:.12em;text-transform:uppercase;color:${tinta}}
.eti b{display:block;font-weight:500;letter-spacing:.14em;margin-bottom:6px}
.eti span{display:block;color:color-mix(in oklab,${tinta} 62%,${fondo})}
</style><div class="reticula"></div><div class="figura">${svg.replace("</style>", temaCss(fondo) + css + "</style>")}</div>
<p class="num">${numero}</p><p class="eti"><b>${nombre}</b>${datos.map((d) => `<span>${d}</span>`).join("")}</p>`;
}

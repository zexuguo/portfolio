// Terra Vista: un globo en su soporte con los lugares análogos marcados, la Luna en un brazo
// y cuatro fichas de misión. Dónde ensayar en la Tierra una misión concreta a la Luna o a Marte.
import { k, G, P, at, S, L, D, halo, peana } from "../comun.mjs";
const C = [-10, -10, 112], R = 54;          // centro y radio del globo
// lugares análogos (lat, lon en grados) que el proyecto puntúa: desiertos, volcanes, hielo
const LUGARES = [[-24, -69], [19, -155], [64, -18], [-77, 162], [27, 9], [31, -110], [-45, -70], [36, 117], [-21, 135], [70, -150], [12, 42], [-3, 37], [41, 44], [-40, 175], [24, 55], [38, -8], [45, 24], [-33, 18], [60, 90]];
const sobreGlobo = ([lat, lon], h = 0) => {
  const a = (lat * Math.PI) / 180, b = ((lon + 40) * Math.PI) / 180, r = R + h;
  return [C[0] + r * Math.cos(a) * Math.cos(b), C[1] + r * Math.cos(a) * Math.sin(b), C[2] + r * Math.sin(a)];
};
const V = G.viewOf(P);
function cuerpo() {
  const o = [peana()];
  // pie del soporte: disco, columna y horquilla
  o.push(halo({ x: -40, y: -40, w: 60, d: 60, r: 30 }, 0, 5));
  o.push(S(k.cylinder(-10, -10, 26, 0, 6, P, 64, 1), { tone: "mid" }), L(k.ring(-10, -10, 20, 6, P, 64), { tone: "lo" }));
  o.push(S(k.cylinder(-10, -10, 4, 6, C[2] - R - 10, P, 24), { tone: "mid", crease: "none" }));
  o.push(S(k.cylinder(-10, -10, 7, C[2] - R - 10, 6, P, 28, 0.5), { tone: "mid" }));
  // fichas de misión apoyadas en la peana (4 misiones)
  ["eva", "rover", "hielo", "sol"].forEach((m, i) => {
    const f = { x: -96 + i * 26, y: 48, w: 20, d: 28, r: 1.5 };
    o.push(S(k.slabOf(f, 0, 1.6 + (3 - i) * 1.6, P, 3, 0.4), { tone: "hi", className: i === 0 ? "mision-activa" : "" }));
    o.push(L(k.lineOnTop([f.x + 4, f.y + 6], [f.x + 15, f.y + 6], 1.6 + (3 - i) * 1.6, P), { tone: "lo", free: true }), L(k.lineOnTop([f.x + 4, f.y + 10], [f.x + 11, f.y + 10], 1.6 + (3 - i) * 1.6, P), { tone: "lo", free: true }));
  });
  // brazo con la Luna (detrás) — se dibuja antes que el globo si queda detrás
  const LUNA = [70, -64, 150], RL = 14;
  const lunaDetras = k.depthOf(LUNA, P) < k.depthOf(C, P);
  const luna = () => [S(k.cylinder(LUNA[0], LUNA[1], 2.2, 6, LUNA[2] - RL - 6, P, 16), { tone: "mid", crease: "none" }), S(k.cylinder(LUNA[0], LUNA[1], 10, 0, 6, P, 32, 0.6), { tone: "mid" }), S(G.sphereOf(LUNA, RL, P), { tone: "hi", className: "luna" })].join("");
  if (lunaDetras) o.push(luna());
  // el globo
  o.push(S(G.sphereOf(C, R, P, { steps: 96 }), { tone: "hi", className: "tierra" }));
  // meridianos y paralelos visibles (solo la cara que mira al lector)
  const visible = (p) => { const n = [(p[0] - C[0]) / R, (p[1] - C[1]) / R, (p[2] - C[2]) / R]; return n[0] * V[0] + n[1] * V[1] + n[2] * V[2] > 0.04; };
  const arco = (pts) => { const tramos = []; let t = []; for (const p of pts) { if (visible(p)) t.push(at(p)); else { if (t.length > 1) tramos.push(t); t = []; } } if (t.length > 1) tramos.push(t); return tramos.map((x) => k.pathOf(x)).join(""); };
  let rej = "";
  for (let lon = -180; lon < 180; lon += 30) rej += arco(Array.from({ length: 61 }, (_, i) => sobreGlobo([-90 + i * 3, lon])));
  for (const lat of [-60, -30, 0, 30, 60]) rej += arco(Array.from({ length: 121 }, (_, i) => sobreGlobo([lat, -180 + i * 3])));
  o.push(L(rej, { tone: "lo", className: "reticula-globo" }));
  // lugares análogos: marcas en la cara visible
  const vis = LUGARES.filter((l) => visible(sobreGlobo(l)));
  o.push(D(vis.map((l) => at(sobreGlobo(l, 0.5))), { size: 2.1, tone: "hi" }));
  o.push(`<g class="anillos">${vis.map((l) => { const [x, y] = at(sobreGlobo(l, 0.5)); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.2"/>`; }).join("")}</g>`);
  if (!lunaDetras) o.push(luna());
  return o;
}
const lamina = {
  fondo: "#b9b3a0", numero: "01", nombre: "Terra Vista",
  datos: ["NASA Space Apps Challenge 2026", "4 missions · 19 new regions", "Three.js · NASA data"],
  body: cuerpo,
  css: `.iso-solid.tierra>.iso-fill{fill:#2f5f9e}.iso-solid.tierra>.iso-shade[data-shade="0"]{fill:#244a7c}.iso-solid.tierra>.iso-shade[data-shade="1"]{fill:#2f5f9e}.iso-solid.tierra>.iso-shade[data-shade="2"]{fill:#3a71b5}.iso-solid.tierra>.iso-shade[data-shade="3"]{fill:#4a84c8}.iso-solid.tierra>.iso-edge{stroke:#1b1a17}
.iso-line.reticula-globo{stroke:#9cc0ea;stroke-width:.9px;opacity:.55}
.iso-solid.luna>.iso-fill{fill:#d7d4cb}.iso-solid.luna>.iso-shade[data-shade="0"]{fill:#a9a69c}.iso-solid.luna>.iso-shade[data-shade="1"]{fill:#bdbab0}.iso-solid.luna>.iso-shade[data-shade="2"]{fill:#ccc9bf}.iso-solid.luna>.iso-shade[data-shade="3"]{fill:#e2dfd6}
.iso-dots[data-tone="hi"] circle{fill:#f3b23c}.anillos circle{fill:none;stroke:#f3b23c;stroke-width:1.1px;vector-effect:non-scaling-stroke}
.iso-solid.mision-activa>.iso-top,.iso-solid.mision-activa>.iso-fill{fill:#f3b23c}`,
};
export default lamina;

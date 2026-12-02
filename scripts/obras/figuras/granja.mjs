// Granja del Código: una parcela de bancales con cultivos y el dron que el jugador programa,
// volando sobre la ruta que ha escrito (en Java o en C).
import { k, G, P, at, S, L, D, orden, halo, peana } from "../comun.mjs";
import { col } from "./_color.mjs";
const BANCAL = (i, j) => ({ x: -92 + i * 34, y: -84 + j * 34, w: 28, d: 28, r: 2 });
function cuerpo() {
  const o = [peana()];
  // tablero de tierra con 5 × 4 bancales
  const T = { x: -98, y: -90, w: 176, d: 142, r: 4 };
  o.push(halo(k.insetPlan(T, 6), 0, 4), S(k.slabOf(T, 0, 6, P, 6, 0.8), { tone: "mid", className: "hierba" }));
  const celdas = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) celdas.push([i, j]);
  const cosechado = new Set(["1,1", "2,1", "3,1", "3,2", "3,3"]); // la ruta ya recorrida
  for (const [i, j] of orden(celdas, ([i, j]) => { const b = BANCAL(i, j); return [b.x + 14, b.y + 14, 6]; })) {
    const b = BANCAL(i, j);
    o.push(S(k.slabOf(b, 6, 3, P, 4, 0.5), { tone: "mid", className: "tierra" }));
    for (let s = 0; s < 3; s++) o.push(L(k.lineOnTop([b.x + 3, b.y + 7 + s * 7], [b.x + b.w - 3, b.y + 7 + s * 7], 9, P), { tone: "lo", className: "surco" }));
    if (!cosechado.has(`${i},${j}`)) {
      const plantas = [[b.x + 7, b.y + 7], [b.x + 21, b.y + 7], [b.x + 14, b.y + 14], [b.x + 7, b.y + 21], [b.x + 21, b.y + 21]];
      for (const [x, y] of orden(plantas, ([x, y]) => [x, y, 9])) o.push(S(G.solidOf([[0, 2.6, 1], [2, 3.2, 1], [5, 2.2, 1], [7.5, 0.2, 1]], G.frameAlong([x, y, 9], [0, 0, 1]), P, {}), { tone: "hi", className: "planta" }));
    }
  }
  // ruta programada: de la casilla de salida a la del dron, por el centro de los bancales
  const centro = (i, j) => { const b = BANCAL(i, j); return [b.x + 14, b.y + 14]; };
  const ruta = [[0, 1], [1, 1], [2, 1], [3, 1], [3, 2], [3, 3]].map(([i, j]) => [...centro(i, j), 9.6]);
  o.push(L(k.pathOf(ruta.map(at)), { tone: "hi", dashed: true, className: "ruta" }), D(ruta.map(at), { size: 1.3, tone: "hi" }));
  // granero y depósito de agua
  const GR = { x: 90 - 8, y: -80, w: 26, d: 34, r: 1 };
  o.push(S(k.slabOf(GR, 0, 22, P, 2, 0.6), { tone: "hi", className: "granero" }));
  o.push(S(k.slabOf({ x: GR.x - 2, y: GR.y - 2, w: GR.w + 4, d: GR.d + 4, r: 1 }, 22, 3, P, 2), { tone: "mid" }));
  o.push(S(k.slabOf({ x: GR.x + GR.w - 0.5, y: GR.y + 10, w: 0.6, d: 12, r: 0 }, 2, 12, P, 1), { tone: "lo" }));
  o.push(S(k.cylinder(95, 0, 9, 0, 26, P, 36, 0.6), { tone: "mid" }), L([8, 17].map((z) => k.sideArc(95, 0, 9, z, P, 28)).join(""), { tone: "lo" }), S(k.cylinder(95, 0, 9.8, 26, 2, P, 36), { tone: "mid" }));
  // el dron, volando sobre la última casilla de la ruta
  const [dx, dy] = centro(3, 3), dz = 74;
  o.push(halo({ x: dx - 16, y: dy - 16, w: 32, d: 32, r: 16 }, 9.4, 8));
  o.push(k.wireSvg(at([dx, dy, dz - 4]), at([dx, dy, 10]), { tone: "faint", dashed: true, size: 1 }));
  const brazos = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([sx, sy]) => [dx + sx * 19, dy + sy * 19]);
  const atras = orden(brazos, ([x, y]) => [x, y, dz]);
  const rotor = ([x, y]) => [S(k.cylinder(x, y, 1.6, dz, 3, P, 14), { tone: "mid" }), S(k.cylinder(x, y, 11, dz + 3, 0.6, P, 40), { tone: "lo", className: "helice" }), L(k.ring(x, y, 11, dz + 3.6, P, 40), { tone: "hi" })].join("");
  o.push(rotor(atras[0]), rotor(atras[1]));
  for (const [x, y] of atras) o.push(L(k.lineOnTop([dx, dy], [x, y], dz + 1, P), { tone: "hi" }));
  o.push(S(k.slabOf({ x: dx - 10, y: dy - 12, w: 20, d: 24, r: 5 }, dz - 4, 8, P, 6, 0.8), { tone: "hi", className: "dron" }));
  o.push(D([at([dx + 4, dy - 6, dz + 3])], { size: 1.1, tone: "hi" }));
  o.push(rotor(atras[2]), rotor(atras[3]));
  return o;
}
const lamina = {
  fondo: "#a8c6cf", numero: "04", nombre: "Granja del Código",
  datos: ["Learn Java and C by coding a farm drone", "40 levels · 10 worlds · weekly league", "Sandboxed real compilation"],
  body: cuerpo,
  css: [col("hierba", "#7fb86a", "#4d7a3e", "#5d8e4b", "#6ea15a", "#78ad63"), col("tierra", "#8a5f3c", "#5a3c24", "#6a472b", "#7a5333", "#845a38"),
    col("planta", "#4fae57", "#2e7234", "#378140", "#41924a", "#49a051"), col("granero", "#d9533f", "#8f3326", "#a63c2d", "#bf4535", "#cf4d3b"), col("dron", "#f4f1e8", "#b8b5ab", "#ccc9bf", "#dedbd2", "#ebe8df"),
    `.iso-line.surco{stroke:#5a3c24}.iso-line.ruta{stroke:#1b1a17;stroke-width:1.8px}.iso-solid.helice>.iso-fill,.iso-solid.helice>.iso-top{fill:rgb(27 26 23 / .32)}`].join("\n"),
};
export default lamina;

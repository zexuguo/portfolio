// Agente de trading: un raíl lleva las órdenes que propone el LLM hasta una barrera roja (la capa de
// riesgo, escrita en código). Una orden espera parada; otra ya ha pasado hacia el exchange de demo.
import { k, G, P, S, L, D, halo, peana } from "../comun.mjs";
import { col } from "./_color.mjs";
function cuerpo() {
  const o = [peana()];
  // raíl de lado a lado
  for (const y of [-14, 6]) o.push(S(k.slabOf({ x: -60, y, w: 116, d: 4, r: 1 }, 0, 4, P, 3, 0.4), { tone: "mid" }));
  for (let x = -54; x < 56; x += 12) o.push(S(k.slabOf({ x, y: -17, w: 4, d: 30, r: 0.5 }, 0, 1.4, P, 2), { tone: "lo", crease: "none" }));
  // el proponedor (LLM): caja con rejilla y una luz
  const LLM = { x: -104, y: -40, w: 44, d: 56, r: 6 };
  o.push(halo(k.insetPlan(LLM, 4), 0, 5), S(k.slabOf(LLM, 0, 46, P, 8, 1), { tone: "mid", className: "llm" }));
  o.push(L(k.planOutline(k.insetPlan(LLM, 4), 46, P, 6), { tone: "lo" }), D(k.dotGrid(LLM.x + 10, LLM.y + 10, 5, 7, 6, 46, P), { size: 0.5, tone: "lo" }));
  o.push(S(G.sphereOf([LLM.x + 34, LLM.y + 46, 46], 4.5, P, { steps: 32 }), { tone: "hi", className: "luz" }));
  o.push(S(k.slabOf({ x: LLM.x + LLM.w - 2, y: -18, w: 4, d: 32, r: 1 }, 4, 12, P, 2), { tone: "lo" }));
  // el exchange de demo
  const EX = { x: 56, y: -44, w: 48, d: 62, r: 6 };
  o.push(halo(k.insetPlan(EX, 4), 0, 5), S(k.slabOf(EX, 0, 34, P, 8, 1), { tone: "mid", className: "exchange" }));
  // monitor de pie sobre el exchange; las velas van en su cara frontal (la que mira al lector)
  const MON = { x: EX.x + 3, y: EX.y + 12, w: 42, d: 4, r: 1 }, Z0 = 40, ALTO = 36;
  o.push(S(k.slabOf({ x: EX.x + 18, y: EX.y + 13, w: 12, d: 2, r: 0.5 }, 34, Z0 - 34, P, 2), { tone: "mid" }));
  o.push(S(k.slabOf(MON, Z0, ALTO, P, 3, 0.4), { tone: "hi", className: "monitor" }));
  // serie ilustrativa fija [apertura, cierre]: legible, con subidas y bajadas
  const SERIE = [[9, 14], [14, 11], [11, 17], [17, 15], [15, 21], [21, 18], [18, 25]];
  const velas = SERIE.map(([a, c], i) => {
    const x = 5 + i * 5, lo = Math.min(a, c), al = Math.abs(c - a), col = c > a ? "#3fd08a" : "#e5402b";
    return `<rect x="${x + 1.25}" y="${ALTO - lo - al - 2.5}" width="0.5" height="${al + 5}" fill="${col}"/><rect x="${x}" y="${ALTO - lo - al}" width="3" height="${al}" fill="${col}"/>`;
  });
  const limite = ALTO - 5;
  o.push(`<g transform="${k.sideMatrix([MON.x, MON.y + MON.d], Z0 + ALTO, P, "left")}"><rect x="1.5" y="1.5" width="${MON.w - 3}" height="${ALTO - 3}" rx="0.8" fill="#151513"/>${velas.join("")}<rect x="1.5" y="${limite}" width="${MON.w - 3}" height="0.5" fill="#e5402b" opacity=".8"/></g>`);
  o.push(S(k.slabOf({ x: EX.x + 8, y: EX.y + 44, w: 30, d: 10, r: 1 }, 34, 0.8, P, 2), { tone: "lo", crease: "none", className: "placa-demo" }));
  o.push(k.faceTextSvg(k.topMatrix([EX.x + 12, EX.y + 51], 34.8, P, "x"), "DEMO", { size: 6, tone: "hi" }));
  // la barrera de riesgo: dos postes y un brazo rojo bajado
  for (const y of [-24, 16]) o.push(S(k.cylinder(4, y, 3, 0, 26, P, 20), { tone: "mid" }), S(k.cylinder(4, y, 4, 26, 3, P, 20, 0.4), { tone: "mid" }));
  o.push(S(k.slabOf({ x: 1, y: -24, w: 6, d: 40, r: 1.5 }, 18, 5, P, 3, 0.5), { tone: "hi", className: "barrera" }));
  for (let y = -18; y < 14; y += 8) o.push(S(k.slabOf({ x: 1, y, w: 6, d: 4, r: 0 }, 23, 0.01, P, 1), { tone: "hi", flat: true, crease: "none", className: "franja-blanca" }));
  // órdenes: una espera ante la barrera, otra ya ha pasado, otra sale del LLM
  const ficha = (x, cls) => [S(k.cylinder(x, -4, 7, 4, 5, P, 32, 0.6), { tone: "hi", className: cls }), L(k.ring(x, -4, 4, 9, P, 24), { tone: "lo" })].join("");
  o.push(ficha(-44, "orden"), ficha(-14, "orden"), ficha(38, "orden-ok"));
  return o;
}
const lamina = {
  fondo: "#a9c9b6", numero: "07", nombre: "Trading agent",
  datos: ["LLM proposes · code decides", "Hard risk limits · demo account only", "Python · OKX API · 170 tests"],
  body: cuerpo,
  css: [col("llm", "#2b2a27", "#121210", "#1a1917", "#22211e", "#272623"), col("exchange", "#f3f0e7", "#b3ae9f", "#c9c4b6", "#dcd8cb", "#e9e5d9"),
    col("barrera", "#e5402b", "#9e2618", "#b52e1f", "#cc3625", "#dc3c29"), col("orden", "#f3f0e7", "#b3ae9f", "#c9c4b6", "#dcd8cb", "#e9e5d9"), col("orden-ok", "#3aa27a", "#226347", "#2a7656", "#318a65", "#369670"),
    `.iso-solid.luz>.iso-fill,.iso-solid.luz>.iso-shade{fill:#3fd08a}.iso-solid.franja-blanca>.iso-fill{fill:#fbfaf5}
.iso-solid.placa-demo>.iso-fill,.iso-solid.placa-demo>.iso-top{fill:#1b1a17}.iso-face-text[data-tone="hi"]{fill:#f3f0e7;font-weight:700}`].join("\n"),
};
export default lamina;

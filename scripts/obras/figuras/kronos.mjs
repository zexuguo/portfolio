// Kronos: pizarra táctica con los dos equipos, selector de 3 estados (modelo oculto de Markov)
// e impresora que saca la secuencia decodificada (Viterbi) en una tira de papel.
import { k, P, at, S, L, D, orden, halo, peana } from "../comun.mjs";
const ESC = 1.5, PIZ = { x: -100, y: -88, w: 165, d: 110, r: 4 }, CX = PIZ.x + 4, CY = PIZ.y + 4, ZP = 16;
const campo = ([x, y]) => [CX + x * ESC, CY + y * ESC];
const ROJOS = [[52, 46], [58, 30], [62, 52], [66, 40], [70, 22], [72, 58], [76, 34], [80, 48], [84, 28], [88, 40], [99, 34]];
const AZULES = [[6, 34], [22, 20], [24, 46], [30, 32], [36, 54], [40, 14], [44, 38], [48, 24], [54, 60], [58, 8], [64, 62]];
function cuerpo() {
  const o = [peana()];
  // tira de papel con la secuencia (local / visitante / balón parado), saliendo de la impresora
  const TIRA = { x: -100, y: 40, w: 168, d: 12 }, IMP = { x: 70, y: 30, w: 32, d: 32, r: 3 };
  let sx = TIRA.x, sem = 11, e = 0; const azar = () => ((sem = (sem * 16807) % 2147483647) / 2147483647);
  o.push(S(k.slabOf({ ...TIRA, r: 0 }, 0, 0.5, P, 1), { tone: "hi", crease: "none", className: "papel" }));
  const EST = ["local", "visitante", "parado"];
  while (sx < TIRA.x + TIRA.w) {
    const largo = 4 + Math.floor(azar() * 16);
    o.push(S(k.slabOf({ x: sx, y: TIRA.y + 3, w: Math.min(largo, TIRA.x + TIRA.w - sx) - 0.6, d: TIRA.d - 6, r: 0 }, 0.5, 0.01, P, 1), { tone: "mid", flat: true, crease: "none", className: `est-${EST[e]}` }));
    sx += largo; e = azar() < 0.12 ? 2 : e === 2 ? (azar() < 0.5 ? 0 : 1) : (azar() < 0.55 ? 1 - e : e);
  }
  const tt = k.topTicks(TIRA.x + 2, TIRA.x + TIRA.w - 2, 4, 5, TIRA.y + 0.6, 0.5, [1.4, 2.6], P);
  o.push(L(tt.minor, { tone: "lo" }), L(tt.major, { tone: "mid" }));
  // pizarra sobre cuatro patas
  for (const [x, y] of orden(k.corners(PIZ, 10), ([x, y]) => [x, y, 0])) o.push(S(k.cylinder(x, y, 3.4, 0, ZP - 4, P, 20), { tone: "mid" }));
  o.push(halo(k.insetPlan(PIZ, 6), ZP - 4, 5), S(k.slabOf(PIZ, ZP - 4, 4, P, 6, 0.8), { tone: "mid", className: "cesped" }));
  const zt = ZP, li = (a, b) => L(k.lineOnTop(campo(a), campo(b), zt, P), { tone: "lit", className: "cal" });
  const re = (x0, y0, x1, y1) => li([x0, y0], [x1, y0]) + li([x1, y0], [x1, y1]) + li([x1, y1], [x0, y1]) + li([x0, y1], [x0, y0]);
  for (let i = 1; i < 10; i++) o.push(L(k.lineOnTop(campo([i * 10.5, 0]), campo([i * 10.5, 68]), zt, P), { tone: "faint", className: "franja" }));
  o.push(re(0, 0, 105, 68), li([52.5, 0], [52.5, 68]), re(0, 13.85, 16.5, 54.15), re(88.5, 13.85, 105, 54.15), re(0, 24.85, 5.5, 43.15), re(99.5, 24.85, 105, 43.15));
  o.push(L(k.ring(...campo([52.5, 34]), 9.15 * ESC, zt, P, 64), { tone: "lit", className: "cal" }));
  for (const x of [-2.2, 105]) o.push(S(k.slabOf({ x: campo([x, 0])[0], y: campo([0, 30.3])[1], w: 2.2 * ESC, d: 7.32 * ESC, r: 0.3 }, zt, 3.2, P, 2), { tone: "hi", className: "porteria" }));
  for (const [p, eq] of orden([...ROJOS.map((p) => [p, "rojo"]), ...AZULES.map((p) => [p, "azul"])], ([p]) => [...campo(p), zt])) {
    const [x, y] = campo(p);
    o.push(S(k.cylinder(x, y, 2.8, zt, 4.4, P, 24, 0.4), { tone: "hi", className: `eq-${eq}` }), L(k.ring(x, y, 1.5, zt + 4.4, P, 16), { tone: "lo" }));
  }
  const [bx, by] = campo([55, 36]);
  o.push(S(k.cylinder(bx, by, 1.6, zt, 3, P, 18), { tone: "hi", className: "balon" }));
  // selector de 3 estados
  const CAJA = { x: 72, y: -88, w: 32, d: 34, r: 3 }, kx = CAJA.x + 16, ky = CAJA.y + 17;
  o.push(S(k.slabOf(CAJA, 0, 14, P, 6, 0.8), { tone: "mid" }), L(k.planOutline(k.insetPlan(CAJA, 3), 14, P, 4), { tone: "faint" }));
  const pos = [0, 1, 2].map((i) => -Math.PI / 2 + (i - 1) * 0.9);
  ["local", "visitante", "parado"].forEach((est, i) => o.push(S(k.cylinder(kx + Math.cos(pos[i]) * 12.5, ky + Math.sin(pos[i]) * 12.5, 1.6, 14, 0.8, P, 14), { tone: "hi", className: `est-${est}` })));
  o.push(S(k.cylinder(kx, ky, 7.5, 14, 7, P, 36), { tone: "hi" }), L(k.knurl(kx, ky, 7.5, 14.6, 20.4, 40, P), { tone: "lo" }));
  o.push(L(k.lineOnTop([kx, ky], [kx + Math.cos(pos[0]) * 6, ky + Math.sin(pos[0]) * 6], 21, P), { tone: "hi" }));
  o.push(D(k.corners(CAJA, 3).map(([x, y]) => at([x, y, 14])), { size: 0.5 }));
  o.push(k.wireSvg(at([kx, CAJA.y + CAJA.d, 5]), at([IMP.x + 16, IMP.y, 6]), { via: [at([kx, CAJA.y + CAJA.d + 18, 1]), at([IMP.x + 16, IMP.y - 18, 1])], tone: "mid", size: 1.3 }));
  // impresora
  o.push(S(k.slabOf(IMP, 0, 16, P, 6, 0.8), { tone: "mid" }), S(k.slabOf({ x: IMP.x - 1, y: TIRA.y + 1, w: 3, d: TIRA.d - 2, r: 0.5 }, 3, 4, P, 2), { tone: "lo" }));
  o.push(L(k.planOutline(k.insetPlan(IMP, 3), 16, P, 4), { tone: "faint" }), D([0, 1, 2].map((i) => at([IMP.x + 8 + i * 6, IMP.y + 8, 16])), { size: 0.9, tone: "hi" }));
  return o;
}
import { col } from "./_color.mjs";
const lamina = {
  fondo: "#a9c2ab", numero: "02", nombre: "Kronos",
  datos: ["HMM · 3 states · Viterbi", "199,319 frames · ball unseen 41%", "spellF1 0.408 → 0.528"],
  body: cuerpo,
  css: [col("eq-rojo", "#e8553f", "#a83a28", "#c2432f", "#d64c37", "#e15139"), col("eq-azul", "#4f7fe0", "#2f56a8", "#3864c0", "#4171d2", "#4979da"),
    col("cesped", "#2f7a50", "#1d4d33", "#22593b", "#276644", "#2b6e4a"), col("balon", "#ffffff", "#c9c9c4", "#dcdcd7", "#ebebe6", "#f5f5f0"),
    `.iso-solid.est-local>.iso-fill,.iso-solid.est-local>.iso-top{fill:#e8553f}.iso-solid.est-visitante>.iso-fill,.iso-solid.est-visitante>.iso-top{fill:#4f7fe0}.iso-solid.est-parado>.iso-fill,.iso-solid.est-parado>.iso-top{fill:#8c897f}
.iso-line.cal{stroke:#f4f1e6;stroke-width:1.3px}.iso-line.franja{stroke:#2a6d47}.iso-solid.papel>.iso-top,.iso-solid.papel>.iso-fill{fill:#fbfaf5}`].join("\n"),
};
export default lamina;

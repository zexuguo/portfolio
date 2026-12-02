// Gestión de talleres: la impresora de resguardos sacando un tique con su QR (la página pública de
// seguimiento) junto a la reparación: un móvil abierto con su pieza y el destornillador.
import { k, G, P, at, S, L, D, halo, peana } from "../comun.mjs";
import { col } from "./_color.mjs";
import { readFileSync } from "node:fs";
// QR real (apunta al portfolio): matriz leída del SVG que genera qrencode
const qr = readFileSync(new URL("../fuentes/qr.svg", import.meta.url), "utf8");
const celdas = []; for (const m of qr.matchAll(/<rect x="(\d+)" y="(\d+)" width="1" height="1"/g)) celdas.push([+m[1], +m[2]]);
function cuerpo() {
  const o = [peana()];
  // impresora térmica
  const IMP = { x: -40, y: -86, w: 70, d: 56, r: 8 };
  o.push(halo(k.insetPlan(IMP, 4), 0, 5), S(k.slabOf(IMP, 0, 30, P, 8, 1.2), { tone: "mid", className: "impresora" }));
  o.push(L(k.planOutline(k.insetPlan(IMP, 4), 30, P, 6), { tone: "lo" }), S(k.slabOf({ x: IMP.x + 8, y: IMP.y + 8, w: 22, d: 14, r: 2 }, 30, 1, P, 3), { tone: "lo" }));
  o.push(D([at([IMP.x + 52, IMP.y + 14, 30]), at([IMP.x + 58, IMP.y + 14, 30])], { size: 1.3, tone: "hi" }));
  o.push(S(k.slabOf({ x: IMP.x + 8, y: IMP.y + IMP.d - 2, w: 54, d: 2, r: 0.5 }, 14, 3, P, 2), { tone: "lo" }));
  // el tique sale de la ranura y cae sobre la peana
  const TQ = { x: IMP.x + 10, y: IMP.y + IMP.d, w: 50, d: 112, r: 0 };
  o.push(S(k.slabOf(TQ, 0, 0.8, P, 1), { tone: "hi", className: "papel" }));
  const zt = 0.8;
  o.push(L(k.lineOnTop([TQ.x + 6, TQ.y + 8], [TQ.x + 32, TQ.y + 8], zt, P), { tone: "hi", free: true, className: "texto-grueso" }));
  for (const [y, l] of [[16, 26], [22, 38], [28, 30], [36, 40], [42, 22]]) o.push(L(k.lineOnTop([TQ.x + 6, TQ.y + y], [TQ.x + 6 + l, TQ.y + y], zt, P), { tone: "mid", free: true }));
  o.push(L(k.lineOnTop([TQ.x + 4, TQ.y + 49], [TQ.x + TQ.w - 4, TQ.y + 49], zt, P), { tone: "lo", dashed: true }));
  // QR: cada módulo es un cuadradito sobre el papel
  const n = Math.max(...celdas.map(([x]) => x)) + 1, lado = 38 / n, qx = TQ.x + 6, qy = TQ.y + 56;
  o.push(`<g class="qr">${celdas.map(([x, y]) => `<path d="${k.planOutline({ x: qx + x * lado, y: qy + y * lado, w: lado, d: lado, r: 0 }, zt + 0.02, P, 1)}"/>`).join("")}</g>`);
  // móvil abierto en reparación con su batería al lado, y el destornillador
  const MOV = { x: 50, y: -60, w: 34, d: 66, r: 6 };
  o.push(halo(k.insetPlan(MOV, 2), 0, 4), S(k.slabOf(MOV, 0, 4, P, 8, 0.6), { tone: "mid", className: "carcasa" }));
  o.push(S(k.slabOf({ x: MOV.x + 3, y: MOV.y + 3, w: MOV.w - 6, d: MOV.d - 6, r: 4 }, 4, 0.01, P, 6), { tone: "lo", flat: true, crease: "none", className: "interior" }));
  for (const [x, y, w, d] of [[56, -52, 12, 10], [70, -52, 8, 8], [56, -36, 22, 6]]) o.push(S(k.slabOf({ x, y, w, d, r: 0.6 }, 4, 1.6, P, 2), { tone: "mid", className: "chip" }));
  o.push(S(k.slabOf({ x: 54, y: 14, w: 26, d: 40, r: 2 }, 0, 3, P, 4, 0.4), { tone: "hi", className: "bateria" }));
  o.push(L(k.lineOnTop([58, 20], [76, 20], 3, P), { tone: "lo", free: true }));
  o.push(S(G.solidOf([[0, 3.4, 1], [26, 3.4, 1]], G.frameAlong([20, 74, 3.6], [1, -0.35, 0]), P), { tone: "hi", className: "mango" }));
  o.push(S(G.solidOf([[0, 1.1], [22, 1.1], [24, 0.4]], G.frameAlong([44.5, 65.4, 3.6], [1, -0.35, 0]), P), { tone: "hi", className: "punta" }));
  return o;
}
const lamina = {
  fondo: "#bcb8dc", numero: "06", nombre: "Repair shop platform",
  datos: ["Customers · repairs · payments", "QR receipt · public status page", "Next.js · Supabase · multi-shop"],
  body: cuerpo,
  css: [col("impresora", "#efece4", "#a9a598", "#c2beb1", "#d7d3c7", "#e5e1d6"), col("carcasa", "#2c2b33", "#14131a", "#1c1b22", "#24232b", "#29282f"),
    col("chip", "#3c3a44", "#1e1d24", "#27262e", "#302f37", "#38363f"), col("bateria", "#6f6cc6", "#46439a", "#524fac", "#5e5bba", "#6865c2"),
    col("mango", "#e5402b", "#9e2618", "#b52e1f", "#cc3625", "#dc3c29"), col("punta", "#c9c7c1", "#8e8c86", "#a3a19b", "#b6b4ae", "#c1bfb9"),
    `.iso-solid.papel>.iso-fill,.iso-solid.papel>.iso-top{fill:#fdfcf8}.iso-solid.interior>.iso-fill{fill:#45434f}.qr path{fill:#1b1a17}.iso-line.texto-grueso{stroke-width:3px}`].join("\n"),
};
export default lamina;

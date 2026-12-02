// Clawd desmontado: carcasa trasera, placa con la ESP32-S3, pantalla con el cangrejo, marco y tornillos.
import { k, P, at, S, L, D, orden, halo, peana } from "../comun.mjs";
const CAJA = { x: -50, y: -70, w: 100, d: 128, r: 12 };
const PCB = { x: -43, y: -62, w: 86, d: 112, r: 3 };
const PANEL = { x: -44, y: -63, w: 88, d: 114, r: 3 };
const VISTA = { x: -38, y: -56, w: 76, d: 98, r: 1 };
const Z = { tras: 14, pcb: 56, panel: 98, marco: 136, tornillo: 156 };
const ESQ = k.corners(CAJA, 7);
const CANGREJO = ["..############..", "..############..", "..##.######.##..", "..##.######.##..", "################", "################", "..############..", "..############.."];
const guias = (a, b) => ESQ.map(([x, y]) => k.wireSvg(at([x, y, a]), at([x, y, b]), { tone: "faint", dashed: true, size: 0.9 })).join("");
function trasera() {
  const z = Z.tras, o = [halo(k.insetPlan(CAJA, 4), z)];
  o.push(S(k.slabOf(CAJA, z, 9, P, 10, 1.2), { tone: "mid" }), L(k.planOutline(k.insetPlan(CAJA, 4), z + 9, P, 10), { tone: "lo" }));
  for (let i = 0; i < 7; i++) o.push(S(k.slabOf({ x: -22, y: -24 + i * 6, w: 44, d: 2.4, r: 1.2 }, z + 9, 0.01, P, 4), { tone: "lo", flat: true, crease: "none", className: "ranura" }));
  for (const [x, y] of orden(ESQ, ([x, y]) => [x, y, z])) o.push(S(k.cylinder(x, y, 4, z + 9, 7, P, 24), { tone: "mid" }), L(k.ring(x, y, 1.6, z + 16, P, 16), { tone: "lo" }));
  o.push(S(k.slabOf({ x: -9, y: CAJA.y + CAJA.d - 3, w: 18, d: 3, r: 1.5 }, z + 2.5, 4, P, 4), { tone: "lo" }));
  return o.join("");
}
function placa() {
  const z = Z.pcb, zt = z + 2, o = [halo(k.insetPlan(PCB, 4), z)];
  o.push(S(k.slabOf(PCB, z, 2, P, 6, 0.4), { tone: "mid", className: "pcb" }), L(k.planOutline(k.insetPlan(PCB, 3), zt, P, 4), { tone: "faint" }));
  o.push(L(k.corners(PCB, 4.5).map(([x, y]) => k.ring(x, y, 2.4, zt, P, 18)).join(""), { tone: "lo" }));
  o.push(S(k.slabOf({ x: -28, y: -56, w: 36, d: 50, r: 1 }, zt, 1, P, 3), { tone: "mid" }));
  const bl = { x: -26, y: -42, w: 32, d: 34, r: 1 };
  o.push(S(k.slabOf(bl, zt + 1, 5, P, 3, 0.5), { tone: "hi", className: "metal" }), L(k.planOutline(k.insetPlan(bl, 2.5), zt + 6, P, 3), { tone: "faint" }), D(k.dotGrid(bl.x + 6, bl.y + 6, 5, 5, 5, zt + 6, P), { size: 0.35, tone: "lo" }));
  const zig = []; for (let i = 0; i <= 8; i++) zig.push(at([-24 + i * 3.8, -53 + (i % 2) * 6, zt + 1]));
  o.push(L(k.pathOf(zig), { tone: "mid" }));
  for (const c of [{ x: 14, y: -50, w: 18, d: 12 }, { x: 14, y: -32, w: 10, d: 10 }, { x: -26, y: 2, w: 14, d: 9 }]) o.push(S(k.slabOf({ ...c, r: 0.6 }, zt, 2.2, P, 2, 0.3), { tone: "mid" }), D([at([c.x + 2, c.y + 2, zt + 2.2])], { size: 0.4, tone: "lo" }));
  for (const [x, y] of orden([[30, -18], [34, -18], [30, -12], [34, -12], [-6, 6], [-2, 6]], ([x, y]) => [x, y, zt])) o.push(S(k.slabOf({ x: x - 1, y: y - 1.6, w: 2, d: 3.2, r: 0.3 }, zt, 1.4, P, 2), { tone: "mid", crease: "none" }));
  o.push(S(k.cylinder(22, 20, 11, zt, 3, P, 40, 0.5), { tone: "mid" }), L([7, 4.5, 2].map((r) => k.ring(22, 20, r, zt + 3, P, 32)).join(""), { tone: "lo" }));
  o.push(S(k.cylinder(-24, 24, 3, zt, 2, P, 20), { tone: "mid" }), D([at([-24, 24, zt + 2])], { size: 0.6, tone: "lo" }));
  for (const y of [-12, 4]) o.push(S(k.slabOf({ x: PCB.x + PCB.w - 6, y, w: 6, d: 9, r: 1 }, zt, 3, P, 3), { tone: "mid" }), S(k.cylinder(PCB.x + PCB.w - 3, y + 4.5, 1.8, zt + 3, 1, P, 16), { tone: "hi" }));
  o.push(S(k.slabOf({ x: -6, y: PCB.y + PCB.d - 8, w: 12, d: 9, r: 2 }, zt, 3.6, P, 4, 0.4), { tone: "hi", className: "metal" }));
  o.push(S(k.slabOf({ x: -14, y: 36, w: 28, d: 5, r: 0.6 }, zt, 2, P, 2), { tone: "mid" }));
  return o.join("");
}
function panel() {
  const z = Z.panel, zt = z + 3.4, o = [halo(k.insetPlan(PANEL, 4), z)];
  o.push(S(k.slabOf(PANEL, z, 3.4, P, 4, 0.5), { tone: "mid" }), S(k.slabOf(VISTA, zt, 0.01, P, 2), { tone: "lo", flat: true, crease: "none", className: "cristal" }));
  const lado = 3.2, x0 = -lado * 6, y0 = -34, pix = [];
  CANGREJO.forEach((f, j) => [...f].forEach((c, i) => { if (c === "#") pix.push([x0 + i * lado, y0 + j * lado]); }));
  for (const [x, y] of orden(pix, ([x, y]) => [x, y, zt])) o.push(S(k.slabOf({ x, y, w: lado - 0.4, d: lado - 0.4, r: 0 }, zt, 0.7, P, 1), { tone: "hi", lit: true, crease: "none", className: "cangrejo" }));
  o.push(L(k.lineOnTop([VISTA.x + 5, VISTA.y + 6], [VISTA.x + 22, VISTA.y + 6], zt, P), { tone: "mid", free: true }), D([0, 1, 2, 3, 4].map((i) => at([-6 + i * 3.4, VISTA.y + 6, zt])), { size: 0.55, tone: "mid" }));
  const t = { x: VISTA.x + 5, y: VISTA.y + VISTA.d - 20, w: VISTA.w - 10, d: 14, r: 2 };
  o.push(L(k.planOutline(t, zt, P, 4), { tone: "lo" }), L(k.lineOnTop([t.x + 12, t.y + 5], [t.x + 44, t.y + 5], zt, P), { tone: "mid", free: true }), L(k.lineOnTop([t.x + 12, t.y + 10], [t.x + 34, t.y + 10], zt, P), { tone: "lo", free: true }));
  o.push(k.wireSvg(at([0, PANEL.y + PANEL.d, z + 1.7]), at([0, 41, Z.pcb + 4]), { via: [at([0, PANEL.y + PANEL.d + 12, z - 6]), at([0, PCB.y + PCB.d + 10, Z.pcb + 14]), at([0, PCB.y + PCB.d + 2, Z.pcb + 6])], tone: "mid", size: 1.6 }));
  return o.join("");
}
function marco() {
  const z = Z.marco, o = [halo(k.insetPlan(CAJA, 4), z)];
  const barras = [
    { x: CAJA.x, y: CAJA.y, w: CAJA.w, d: VISTA.y - CAJA.y - 1, r: 4 },
    { x: CAJA.x, y: VISTA.y - 2, w: VISTA.x - CAJA.x - 1, d: VISTA.d + 4, r: 1 },
    { x: VISTA.x + VISTA.w + 1, y: VISTA.y - 2, w: CAJA.x + CAJA.w - VISTA.x - VISTA.w - 1, d: VISTA.d + 4, r: 1 },
    { x: CAJA.x, y: VISTA.y + VISTA.d + 1, w: CAJA.w, d: CAJA.y + CAJA.d - VISTA.y - VISTA.d - 1, r: 4 },
  ];
  for (const b of orden(barras, (b) => [b.x + b.w / 2, b.y + b.d / 2, z])) o.push(S(k.slabOf(b, z, 7, P, 6, 0.8), { tone: "hi", className: "naranja" }));
  o.push(D(ESQ.map(([x, y]) => at([x, y, z + 7])), { size: 0.9, tone: "lo" }), L(ESQ.map(([x, y]) => k.ring(x, y, 2.6, z + 7, P, 16)).join(""), { tone: "lo" }));
  return o.join("");
}
function tornillos() {
  const o = [];
  for (const [x, y] of orden(ESQ, ([x, y]) => [x, y, Z.tornillo])) {
    o.push(S(k.cylinder(x, y, 1.2, Z.tornillo, 12, P, 14), { tone: "mid", crease: "none" }), L([3, 6, 9].map((h) => k.sideArc(x, y, 1.2, Z.tornillo + h, P, 10)).join(""), { tone: "lo" }));
    o.push(S(k.cylinder(x, y, 2.6, Z.tornillo + 12, 2.2, P, 24, 0.3), { tone: "hi", className: "metal" }), L(k.lineOnTop([x - 1.6, y], [x + 1.6, y], Z.tornillo + 14.2, P) + k.lineOnTop([x, y - 1.6], [x, y + 1.6], Z.tornillo + 14.2, P), { tone: "lo" }));
  }
  return o.join("");
}
const lamina = {
  fondo: "#e8b08a", numero: "03", nombre: "Clawd",
  datos: ["ESP32-S3 · C++ · FreeRTOS", "Whisper · 4 languages", "8/8 resets recovered"],
  body: () => [peana({ huella: CAJA }), guias(Z.tras + 16, Z.pcb), trasera(), guias(Z.pcb + 2, Z.panel), placa(), guias(Z.panel + 3.4, Z.marco), panel(), guias(Z.marco + 7, Z.tornillo), marco(), tornillos()],
  css: `.iso-solid.cangrejo[data-lit]>.iso-fill,.iso-solid.cangrejo[data-lit]>.iso-top{fill:#d9653f}.iso-solid.cangrejo[data-lit]>.iso-shade{fill:#b74e2d}.iso-solid.cangrejo[data-lit]>.iso-edge{stroke:#d9653f;stroke-width:.8px}
.iso-solid.cristal>.iso-fill{fill:#1d1c19}
.iso-solid.naranja>.iso-fill,.iso-solid.naranja>.iso-top{fill:#ee8a45}.iso-solid.naranja>.iso-shade[data-shade="0"]{fill:#b85e22}.iso-solid.naranja>.iso-shade[data-shade="1"]{fill:#cf6c2b}.iso-solid.naranja>.iso-shade[data-shade="2"]{fill:#e07a35}.iso-solid.naranja>.iso-shade[data-shade="3"]{fill:#ea843e}
.iso-solid.pcb>.iso-top,.iso-solid.pcb>.iso-fill{fill:#2f4a3c}`,
};
export default lamina;

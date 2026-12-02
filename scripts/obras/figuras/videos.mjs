// Pipeline de vídeo: un pequeño plató. Capi en una plataforma giratoria, la cámara en su trípode,
// un foco y la claqueta. Todo lo que pasa en un rodaje, pero hecho por código.
import { k, G, P, at, S, L, D, halo, peana } from "../comun.mjs";
import { col } from "./_color.mjs";
function capi(x, y, z, e = 1.35) {
  const o = [];
  const c = (v) => v * e;
  for (const dx of [-3, 3]) o.push(S(k.cylinder(x + c(dx), y, c(2.6), z, c(16), P, 18), { tone: "hi", className: "pantalon" }));
  for (const dx of [-3, 3]) o.push(S(k.slabOf({ x: x + c(dx - 3), y: y - c(2), w: c(6), d: c(7), r: c(2) }, z, c(2.4), P, 3), { tone: "hi", className: "zapato" }));
  o.push(S(G.solidOf([[0, c(8.5), 1], [c(16), c(9), 1], [c(22), c(6), 1]], G.frameAlong([x, y, z + c(15)], [0, 0, 1]), P), { tone: "hi", className: "sudadera" }));
  o.push(S(G.sphereOf([x, y, z + c(44)], c(13), P, { steps: 48 }), { tone: "hi", className: "cara" }));
  o.push(S(G.solidOf([[0, c(13.6), 1], [c(5), c(12.4), 1], [c(8), c(8), 1], [c(9.5), 0.1, 1]], G.frameAlong([x, y, z + c(47)], [0, 0, 1]), P), { tone: "hi", className: "gorra" }));
  o.push(S(k.slabOf({ x: x + c(6), y: y - c(7), w: c(12), d: c(14), r: c(6) }, z + c(47), c(1.6), P, 6), { tone: "hi", className: "gorra" }));
  // ojos y mofletes, en la cara que mira al lector
  // mira a la cámara (+x), hacia donde apunta la visera
  const ojo = (dy) => { const d = [1, dy, 0.05]; const n = Math.hypot(...d); return at([x + (d[0] / n) * c(12.6), y + (d[1] / n) * c(12.6), z + c(40.5)]); };
  o.push(D([ojo(-0.36), ojo(0.36)], { size: 2.2, tone: "hi" }));
  return o.join("");
}
function cuerpo() {
  const o = [peana()];
  // plataforma giratoria con su escala grabada
  const [cx, cy] = [-26, -4];
  o.push(halo({ x: cx - 46, y: cy - 46, w: 92, d: 92, r: 46 }, 0, 6), S(k.cylinder(cx, cy, 46, 0, 8, P, 96, 1), { tone: "mid" }), S(k.cylinder(cx, cy, 40, 8, 3, P, 96, 0.6), { tone: "hi", className: "plato" }));
  const tk = k.radialTicks(cx, cy, 44, 72, 6, 8, [1.6, 3.2], P);
  o.push(L(tk.minor, { tone: "lo" }), L(tk.major, { tone: "mid" }));
  o.push(capi(cx, cy, 11));
  // foco en su pie (detrás a la derecha)
  const [fx, fy] = [-80, -76];
  o.push(S(k.cylinder(fx, fy, 9, 0, 3, P, 28), { tone: "mid" }), S(k.cylinder(fx, fy, 1.8, 3, 92, P, 14), { tone: "mid", crease: "none" }));
  o.push(S(k.slabOf({ x: fx - 16, y: fy - 4, w: 32, d: 24, r: 3 }, 95, 30, P, 4, 0.8), { tone: "mid", className: "foco" }));
  // cámara en trípode delante a la derecha, apuntando a Capi
  const [tx, ty] = [72, -14], tz = 58;
  for (const [ax, ay] of [[tx - 16, ty - 8], [tx + 14, ty - 10], [tx + 2, ty + 18]]) o.push(L(k.pathOf([at([ax, ay, 0]), at([tx, ty, tz - 6])]), { tone: "hi", className: "pata" }), D([at([ax, ay, 0])], { size: 1.5, tone: "hi" }));
  o.push(S(k.cylinder(tx, ty, 3.6, tz - 6, 6, P, 18), { tone: "mid" }));
  o.push(S(k.slabOf({ x: tx - 13, y: ty - 9, w: 28, d: 18, r: 3 }, tz, 18, P, 4, 0.8), { tone: "hi", className: "camara" }));
  o.push(S(G.solidOf([[0, 7.6, 1], [10, 7, 1], [14, 8.6, 1]], G.frameAlong([tx - 13, ty, tz + 9], [-1, 0.12, 0]), P), { tone: "hi", className: "objetivo" }));
  o.push(D([at([tx + 9, ty - 5, tz + 18])], { size: 1.6, tone: "hi" }));
  // claqueta en la peana
  const CL = { x: -100, y: 48, w: 40, d: 28, r: 1 };
  o.push(S(k.slabOf(CL, 0, 3, P, 2, 0.4), { tone: "hi", className: "claqueta" }));
  o.push(S(k.slabOf({ x: CL.x, y: CL.y - 7, w: CL.w, d: 6, r: 0.5 }, 3, 2, P, 2), { tone: "hi", className: "claqueta-barra" }));
  for (let i = 0; i < 5; i++) o.push(S(k.slabOf({ x: CL.x + 2 + i * 8, y: CL.y - 6, w: 4, d: 4, r: 0 }, 5.02, 0.01, P, 1), { tone: "hi", flat: true, crease: "none", className: "franja-blanca" }));
  for (const y of [8, 14, 20]) o.push(L(k.lineOnTop([CL.x + 4, CL.y + y], [CL.x + 30, CL.y + y], 3, P), { tone: "lo", free: true, className: "tiza" }));
  return o;
}
const lamina = {
  fondo: "#dcb98b", numero: "08", nombre: "AI video pipeline",
  datos: ["Script → voice → 3D scenes → render", "Own 3D character · 60–75 s vertical", "Three.js · Remotion · Python"],
  body: cuerpo,
  css: [col("sudadera", "#2f5fa8", "#1d3c6c", "#244a84", "#2a5598", "#2e5ca3"), col("pantalon", "#24242a", "#101013", "#17171b", "#1d1d22", "#222227"), col("zapato", "#f4f1e8", "#b8b5ab", "#ccc9bf", "#dedbd2", "#ebe8df"),
    col("cara", "#f3d6b8", "#c9a382", "#d8b493", "#e6c5a5", "#efd0b1"), col("gorra", "#f07a2e", "#a84d14", "#c25a1b", "#db6722", "#e87129"),
    col("plato", "#f1ebdd", "#b8b09e", "#cdc5b3", "#ded7c6", "#e9e2d2"), col("camara", "#2b2a27", "#121210", "#1a1917", "#22211e", "#272623"), col("objetivo", "#3a3935", "#161614", "#22211e", "#2c2b28", "#35342f"),
    col("foco", "#f4f1e8", "#b8b5ab", "#ccc9bf", "#dedbd2", "#ebe8df"), col("claqueta", "#2b2a27", "#121210", "#1a1917", "#22211e", "#272623"), col("claqueta-barra", "#2b2a27", "#121210", "#1a1917", "#22211e", "#272623"),
    `.iso-solid.franja-blanca>.iso-fill{fill:#fbfaf5}.iso-line.pata{stroke:#1b1a17;stroke-width:2.2px}.iso-line.tiza{stroke:#d8d4c8}`].join("\n"),
};
export default lamina;

// Motor de prospección: maqueta de un barrio (inventado) con los negocios marcados. Rojo = sin web
// (los que interesan), negro = ya tienen. La altura del mástil es su puntuación de lead.
import { k, G, P, S, L, orden, halo, peana } from "../comun.mjs";
import { col } from "./_color.mjs";
function cuerpo() {
  const o = [peana()];
  const T = { x: -100, y: -90, w: 196, d: 150, r: 4 };
  o.push(halo(k.insetPlan(T, 6), 0, 4), S(k.slabOf(T, 0, 4, P, 6, 0.8), { tone: "mid", className: "asfalto" }));
  // manzanas en retícula con edificios de alturas distintas
  let sem = 5; const azar = () => ((sem = (sem * 16807) % 2147483647) / 2147483647);
  const edificios = [];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) {
    const mx = -94 + i * 38.5, my = -84 + j * 36;
    if (i === 2 && j === 1) { edificios.push({ parque: true, x: mx, y: my }); continue; }
    for (const [ox, oy] of [[0, 0], [16, 0], [0, 14], [16, 14]]) edificios.push({ x: mx + ox + 1, y: my + oy + 1, w: 13, d: 11, h: 4 + Math.floor(azar() * 5) * 5 });
  }
  for (const e of orden(edificios, (e) => [e.x + 6, e.y + 6, 4])) {
    if (e.parque) { o.push(S(k.slabOf({ x: e.x + 1, y: e.y + 1, w: 29, d: 26, r: 3 }, 4, 1.2, P, 4), { tone: "mid", className: "parque" })); for (const [x, y] of [[e.x + 9, e.y + 9], [e.x + 21, e.y + 17]]) o.push(S(G.sphereOf([x, y, 11], 5, P, { steps: 24 }), { tone: "hi", className: "arbol" })); continue; }
    o.push(S(k.slabOf({ ...e, r: 0.6 }, 4, e.h, P, 2, 0.4), { tone: "mid", className: "edificio" }));
    if (e.h > 12) o.push(L(k.planOutline({ x: e.x + 2.5, y: e.y + 2.5, w: e.w - 5, d: e.d - 5, r: 0 }, 4 + e.h, P, 1), { tone: "faint" }));
  }
  // avenida principal
  o.push(S(k.slabOf({ x: -100, y: -12.5, w: 196, d: 5, r: 0 }, 4, 0.2, P, 1), { tone: "lo", flat: true, crease: "none", className: "avenida" }));
  // chinchetas: [x, y, altura del mástil = puntuación, sin web?]
  const CH = [[-75, -70, 30, false], [-37, -40, 56, true], [40, -70, 26, false], [2, 8, 70, true], [62, 24, 22, false], [-58, 30, 48, true], [80, -30, 20, false]];
  for (const [x, y, h, sinWeb] of orden(CH, ([x, y]) => [x, y, 30])) {
    const base = 4 + (edificios.find((e) => !e.parque && x >= e.x && x <= e.x + e.w && y >= e.y && y <= e.y + e.d)?.h ?? 0);
    o.push(S(k.cylinder(x, y, 0.8, base, h, P, 10), { tone: "hi", crease: "none", className: sinWeb ? "mastil-rojo" : "mastil" }));
    o.push(S(G.sphereOf([x, y, base + h + 4], sinWeb ? 5.4 : 4, P, { steps: 32 }), { tone: "hi", className: sinWeb ? "cabeza-roja" : "cabeza" }));
    o.push(L(k.ring(x, y, 3, base, P, 20), { tone: "lo" }));
  }
  return o;
}
const lamina = {
  fondo: "#d4c6a6", numero: "05", nombre: "Lead engine · CRM",
  datos: ["Finds local businesses with no website", "Lead scoring · sales pipeline · invoices", "OpenStreetMap · Redis · serverless"],
  body: cuerpo,
  css: [col("asfalto", "#5d5a52", "#3a3833", "#45433d", "#504d46", "#58554e"), col("edificio", "#f3eee2", "#bdb6a4", "#cfc8b6", "#e0d9c8", "#ebe5d6"),
    col("parque", "#8db878", "#5a7f4a", "#6b9257", "#7ca466", "#86b071"), col("arbol", "#5f9e50", "#386b2f", "#467d3a", "#548f45", "#5c994c"),
    col("cabeza-roja", "#e5402b", "#9e2618", "#b52e1f", "#cc3625", "#dc3c29"), col("cabeza", "#2a2925", "#121210", "#1a1916", "#22211d", "#282722"),
    col("mastil-rojo", "#e5402b", "#9e2618", "#b52e1f", "#cc3625", "#dc3c29"), col("mastil", "#2a2925", "#121210", "#1a1916", "#22211d", "#282722"),
    `.iso-solid.avenida>.iso-fill{fill:#f2c94c}`].join("\n"),
};
export default lamina;

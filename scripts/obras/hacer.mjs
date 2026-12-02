// Genera las láminas de proyecto: node scripts/obras/hacer.mjs [id…]
// Cada figura (figuras/<id>.mjs) se compone como cartel (comun.mjs → lamina) y se fotografía con Chromium.
import { writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { lamina } from "./comun.mjs";
const IDS = ["terra-vista", "kronos", "clawd", "granja", "crm-leads", "taller-crm", "trading", "videos"];
const pedir = process.argv.slice(2).filter((a) => !a.startsWith("-"));
const tmp = new URL("./.tmp/", import.meta.url).pathname; mkdirSync(tmp, { recursive: true });
const salida = new URL("../../public/proyectos/", import.meta.url).pathname;
for (const id of pedir.length ? pedir : IDS) {
  const f = (await import(`./figuras/${id}.mjs`)).default;
  const html = lamina({ ...f, body: f.body() });
  writeFileSync(`${tmp}${id}.html`, html);
  execFileSync("chromium", ["--headless=new", "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1600,1000", "--virtual-time-budget=2000", `--screenshot=${tmp}${id}.png`, `file://${tmp}${id}.html`], { stdio: "ignore" });
  execFileSync("magick", [`${tmp}${id}.png`, "-quality", "88", `${salida}obra-${id}.webp`]);
  console.log("ok", id);
}

/** Proyectos mostrados (orden = orden en la web). Los textos de cada uno están en el diccionario, por id. */
export const PROYECTOS = [
  { id: "terra-vista", imagen: "/proyectos/portada-terra-vista.webp", href: "https://logos-space-apps-2026.vercel.app" },
  { id: "kronos", imagen: "/proyectos/portada-kronos.webp" },
  { id: "clawd", imagen: "/proyectos/portada-clawd.webp", href: "https://github.com/zexuguo/mascota_esp32/tree/clawd" },
  { id: "granja", imagen: "/proyectos/portada-granja.webp", href: "https://granja-codigo.vercel.app" },
  { id: "crm-leads", imagen: "/proyectos/portada-crm-leads.webp" },
  { id: "taller-crm", imagen: "/proyectos/portada-taller-crm.webp" },
  { id: "trading", imagen: "/proyectos/portada-trading.webp" },
  { id: "videos", imagen: "/proyectos/portada-videos.webp" },
] as const satisfies readonly { id: string; imagen: string; href?: string }[];

export type IdProyecto = (typeof PROYECTOS)[number]["id"];

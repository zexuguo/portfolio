import { PROYECTOS } from "@/data/proyectos";
import type { Diccionario } from "@/i18n/tipos";

export const dos = (n: number) => String(n).padStart(2, "0");

/** Datos fijos + textos traducidos de cada proyecto. «Nombre · evento» se separa en título y evento. */
export function proyectos(t: Diccionario) {
  return PROYECTOS.map((base, i) => {
    const textos = t.proyectos[base.id];
    const [titulo, evento] = textos.nombre.split(" · ") as [string, string?];
    return {
      ...textos,
      id: base.id,
      href: "href" in base ? (base.href as string) : undefined,
      // obra-*: láminas técnicas (scripts/obras). Las portada-*.webp son las del carrusel de la portada
      imagen: `/proyectos/obra-${base.id}.webp`,
      numero: dos(i + 1),
      titulo,
      evento,
    };
  });
}

export type Proyecto = ReturnType<typeof proyectos>[number];

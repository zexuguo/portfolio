import { notFound } from "next/navigation";

/** Cualquier ruta desconocida dentro de un idioma (/en/loquesea) muestra la 404 de ese idioma. */
export default function Resto() {
  notFound();
}

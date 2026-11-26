import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_IDIOMA, RESERVA, esIdioma, type Idioma } from "@/i18n/config";

/** Idiomas que no tenemos pero cuyo hablante lee mejor otro que sí (gallego/euskera → español…). */
const PARECIDOS: Record<string, Idioma> = { gl: "es", eu: "es", oc: "ca", va: "ca", an: "es", ast: "es" };

/** Elige idioma con la cabecera Accept-Language («zh-CN,zh;q=0.9,en;q=0.8»), por orden de preferencia. */
function idiomaDelNavegador(cabecera: string | null): Idioma {
  if (!cabecera) return RESERVA;
  const pedidos = cabecera
    .split(",")
    .map((parte) => {
      const [etiqueta, ...ps] = parte.trim().toLowerCase().split(";");
      const q = Number(ps.find((p) => p.trim().startsWith("q="))?.split("=")[1] ?? 1);
      return { base: etiqueta.split("-")[0], q: Number.isFinite(q) ? q : 0 };
    })
    .filter((p) => p.base && p.base !== "*" && p.q > 0)
    .sort((a, b) => b.q - a.q);
  for (const { base } of pedidos) {
    if (esIdioma(base)) return base;
    if (PARECIDOS[base]) return PARECIDOS[base];
  }
  return RESERVA;
}

/**
 * Si la ruta no empieza por un idioma (/, /#trabajo, /loquesea), redirige a /<idioma>/…:
 * primero el elegido a mano (cookie), luego el del navegador; si no hay ninguno nuestro, inglés.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const primero = pathname.split("/")[1];
  if (esIdioma(primero)) return;

  const cookie = request.cookies.get(COOKIE_IDIOMA)?.value;
  const idioma = esIdioma(cookie) ? cookie : idiomaDelNavegador(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = `/${idioma}${pathname === "/" ? "" : pathname}`;
  const res = NextResponse.redirect(url);
  // la respuesta depende del idioma del navegador: que ninguna caché la comparta entre idiomas
  res.headers.set("Vary", "Accept-Language, Cookie");
  return res;
}


export const config = {
  // todo menos lo interno de Next, archivos con extensión (imágenes, vcf, pdf…), robots/sitemap y /portadas (solo desarrollo)
  matcher: ["/((?!_next|api|portadas|.*\\..*).*)"],
};

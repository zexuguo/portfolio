import { lang } from "next/root-params";
import { ORIGINAL, esIdioma } from "@/i18n/config";
import { diccionario } from "@/i18n";

/** 404 en el idioma de la ruta (/en/xxx → en inglés). */
export default async function NotFound() {
  const l = await lang();
  const idioma = esIdioma(l) ? l : ORIGINAL;
  const t = diccionario(idioma).ui.noEncontrado;
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="meta">{t.codigo}</p>
      <h1 className="mt-6 text-[clamp(3rem,8vw,6rem)] font-light leading-none tracking-[-0.05em]">{t.titulo}</h1>
      <p className="mt-6 max-w-md text-base text-papel/75">{t.texto}</p>
      <a
        href={`/${idioma}`}
        className="mt-10 inline-flex min-h-11 items-center rounded-full bg-papel px-5 text-sm font-medium text-tinta transition-transform hover:scale-[1.03]"
      >
        {t.volver}
      </a>
    </main>
  );
}

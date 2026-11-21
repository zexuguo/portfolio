const link = "inline-flex min-h-11 items-center opacity-70 transition-opacity hover:opacity-100";

/** Menú flotante sin barra: mix-blend-difference lo deja legible encima de fotos e imágenes. */
export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-2 text-white mix-blend-difference sm:px-6 md:px-10">
      <a href="#inicio" className="inline-flex min-h-11 items-center text-sm font-medium tracking-tight">Zexu Guo</a>
      <nav aria-label="Principal" className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.12em] sm:gap-8">
        <a href="#trabajo" className={link} data-scramble>Trabajo</a>
        <a href="#sobre-mi" className={`${link} hidden min-[420px]:inline-flex`} data-scramble>Sobre mí</a>
        <a href="#contacto" className={link} data-scramble>Contacto</a>
      </nav>
    </header>
  );
}

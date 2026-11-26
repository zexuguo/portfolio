const link = "inline-flex min-h-11 items-center opacity-70 transition-opacity hover:opacity-100";

/**
 * Menú flotante. En escritorio, sin barra: mix-blend-difference lo deja legible encima de fotos.
 * En móvil la columna es estrecha y el menú acababa pisando el texto al hacer scroll, así que
 * lleva un fondo propio translúcido y se aparta de la muesca (safe-area).
 */
export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between border-b border-filete bg-tinta/80 px-4 py-1 pt-[max(0.25rem,env(safe-area-inset-top))] text-white backdrop-blur-md sm:px-6 md:border-0 md:bg-transparent md:px-10 md:py-2 md:mix-blend-difference md:backdrop-blur-none">
      <a href="#inicio" className="inline-flex min-h-11 items-center text-sm font-medium tracking-tight">Zexu Guo</a>
      <nav aria-label="Principal" className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.12em] sm:gap-8">
        <a href="#trabajo" className={link} data-scramble>Trabajo</a>
        <a href="#sobre-mi" className={`${link} max-[379px]:hidden`} data-scramble>Sobre mí</a>
        <a href="#contacto" className={link} data-scramble>Contacto</a>
      </nav>
    </header>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="meta">Error 404</p>
      <h1 className="mt-6 text-[clamp(3rem,8vw,6rem)] font-light leading-none tracking-[-0.05em]">Esta página no existe</h1>
      <p className="mt-6 max-w-md text-base text-papel/75">
        Puede que el enlace esté mal escrito o que la página se haya movido. Todo el portfolio está en la portada.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex min-h-11 items-center rounded-full bg-papel px-5 text-sm font-medium text-tinta transition-transform hover:scale-[1.03]"
      >
        Volver a la portada
      </Link>
    </main>
  );
}

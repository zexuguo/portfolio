import "../globals.css";
import { FUENTES } from "../fuentes";

/** Layout raíz de las herramientas internas (solo /portadas, que en producción da 404). */
export default function DevLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${FUENTES} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}

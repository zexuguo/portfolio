"use client";

import { useEffect, useState } from "react";

const fmt = () => new Intl.DateTimeFormat("es-ES", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" }).format(new Date());

/** Hora actual en Barcelona (se pinta en el cliente para no desajustar la hidratación). */
export default function Reloj() {
  const [hora, setHora] = useState<string | null>(null);
  useEffect(() => {
    const upd = () => setHora(fmt());
    upd();
    const id = setInterval(upd, 30_000);
    return () => clearInterval(id);
  }, []);
  return <time className="tabular-nums">{hora ?? "--:--"}</time>;
}

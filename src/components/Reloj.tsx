"use client";

import { useEffect, useState } from "react";

const fmt = (locale: string) =>
  new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "Europe/Madrid" }).format(new Date());

/** Hora actual en Barcelona (se pinta en el cliente para no desajustar la hidratación). */
export default function Reloj({ locale }: { locale: string }) {
  const [hora, setHora] = useState<string | null>(null);
  useEffect(() => {
    const upd = () => setHora(fmt(locale));
    upd();
    const id = setInterval(upd, 30_000);
    return () => clearInterval(id);
  }, [locale]);
  return <time className="tabular-nums">{hora ?? "--:--"}</time>;
}

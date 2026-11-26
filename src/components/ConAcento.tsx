/** Pinta un texto del diccionario: lo que va entre *asteriscos* sale en serif cursiva (.acento). */
export default function ConAcento({ texto, className = "acento" }: { texto: string; className?: string }) {
  return (
    <>
      {texto.split(/(\*[^*]+\*)/).map((tramo, i) =>
        tramo.startsWith("*") && tramo.endsWith("*") && tramo.length > 1 ? (
          <span key={i} className={className}>{tramo.slice(1, -1)}</span>
        ) : (
          tramo
        ),
      )}
    </>
  );
}

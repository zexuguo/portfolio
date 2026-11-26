import type { Diccionario } from "../tipos";

/** Deutsche Übersetzung von es.ts. */
const de: Diccionario = {
  meta: {
    titulo: "Zexu Guo — Portfolio",
    descripcion:
      "Zexu Guo, Junior-Entwickler in Barcelona (DAM und 42). Webanwendungen, Datenbanken und Tools für kleine Unternehmen. Auf der Suche nach einem Praktikum oder einer ersten Junior-Stelle im Homeoffice.",
    descripcionCorta: "Junior-Entwickler: Webanwendungen, Datenbanken und Tools für kleine Unternehmen.",
    sitio: "Portfolio von Zexu Guo",
    ogAlt: "Portfolio von Zexu Guo, Junior-Entwickler",
    puesto: "Junior-Entwickler",
  },
  ui: {
    saltar: "Zum Inhalt springen",
    navPrincipal: "Hauptmenü",
    nav: { trabajo: "Projekte", sobreMi: "Über mich", contacto: "Kontakt" },
    idioma: "Sprache",
    disponible: "Verfügbar",
    verTrabajo: "Projekte ansehen",
    heroFrase: "Junior-Entwickler. Ich baue *Webanwendungen* – von der Datenbank bis zum Bildschirm.",
    queHago: "(01) — Was ich mache",
    trabajoTitulo: "Ausgewählte *Projekte*",
    verEnVivo: "Live-Projekt ansehen",
    abrir: "Öffnen ↗",
    abrirEn: "{titulo} in neuem Tab öffnen",
    casoEstudio: "Fallstudie",
    caso: { problema: "Problem", hice: "Was ich gemacht habe", reto: "Technische Herausforderung", resultado: "Ergebnis" },
    tambien: "Außerdem",
    herramientasTitulo: "Womit ich *arbeite*",
    formacion: "Ausbildung",
    sobreTitulo: "Wer *dahintersteckt*",
    sobreFrase: "Von Hardware und Netzwerken *zur Software.*",
    fuera: "Abseits des Bildschirms",
    ahoraMismo: "Gerade aktuell",
    actualizado: "Stand: {fecha}",
    hackathonsFrase: "Am besten lerne ich *mit einer Deadline* und einem Team – deshalb gehe ich zu Hackathons.",
    arrastra: "Ziehen",
    siguienteFoto: "Nächstes Foto",
    contactoBusco: "Auf der Suche nach einem Praktikum oder einer ersten Junior-Stelle im Homeoffice",
    hablamos: "Ins *Gespräch* kommen?",
    escribir: "Schreiben",
    copiarEmail: "E-Mail kopieren",
    copiado: "Kopiert ✓",
    guardarContacto: "Kontakt speichern",
    volverArriba: "Nach oben ↑",
    noEncontrado: {
      codigo: "Fehler 404",
      titulo: "Diese Seite gibt es nicht",
      texto: "Vielleicht ist der Link falsch geschrieben oder die Seite wurde verschoben. Das ganze Portfolio findet sich auf der Startseite.",
      volver: "Zur Startseite",
    },
  },
  presentacion: { rol: "Junior-Entwickler · Barcelona" },
  manifiesto:
    "Ich entwickle Webanwendungen und Tools *für kleine Unternehmen,* von der Datenbank bis zum Bildschirm. Ich lerne an der *42 Barcelona* und im DAM, und fast alles, was ich kann, habe ich gelernt, *indem ich Dinge gebaut habe, die genutzt werden.*",
  cifras: ["Projekte mit Fallstudie", "Hackathons 2026–2027", "automatisierte Tests in meinen Projekten", "C-Funktionen in Libft (42)"],
  tecnico: {
    intro:
      "Angefangen habe ich bei Hardware und Netzwerken und bin nach und nach bei der Software gelandet – mit einer Datenbank komme ich deshalb genauso zurecht wie mit einem Linux-Server. Fast alles, was ich kann, habe ich mir mit echten Projekten beigebracht.",
    stack: [
      { grupo: "Sprachen", items: ["C", "Java", "Python", "JavaScript", "TypeScript", "SQL", "HTML und CSS"] },
      { grupo: "Web", items: ["Next.js", "React", "Tailwind CSS", "GSAP", "Three.js"] },
      { grupo: "Daten und Cloud", items: ["PostgreSQL", "Supabase", "Redis", "Prisma", "NumPy und pandas", "Vercel"] },
      { grupo: "Systeme und Tools", items: ["Linux", "Shell", "Git und GitHub", "REST-APIs", "Ollama (lokale KI)"] },
    ],
    formacion: [
      {
        titulo: "DAM · Entwicklung plattformübergreifender Anwendungen",
        lugar: "ITIC Barcelona · 1. Ausbildungsjahr, laufend",
        texto: "Programmierung, Datenbanken, Computersysteme, Auszeichnungssprachen, Unternehmenssoftware (ERP/CRM) und Englisch für den Beruf.",
      },
      {
        titulo: "42 Barcelona",
        lugar: "Programmierschule · laufend",
        texto: "Keine Lehrkräfte, keine Stundenpläne: Man lernt durch Projekte und gegenseitige Bewertung unter Studierenden. Piscine in Shell und C abgeschlossen, Libft fertig (43 Funktionen der C-Standardbibliothek).",
      },
      {
        titulo: "SMX · Mikroinformatiksysteme und Netzwerke",
        lugar: "Escola del Treball · Berufsausbildung (Mittelstufe)",
        texto: "Aufbau und Wartung von Rechnern, Netzwerke, Betriebssysteme und IT-Sicherheit.",
      },
    ],
    hackathons:
      "Hackathons: NASA Space Apps Challenge 2026 mit dem Team Logos (Terra Vista) und More Than A Hack 2027 von Talent Arena mit dem Team Kronos.",
  },
  sobreMi: {
    texto:
      "Ich bin Zexu aus Barcelona. Zur Informatik kam ich über Hardware und Netzwerke, inzwischen bin ich bei der Software angekommen. Ich habe als Support- und Systemtechniker gearbeitet, in Barcelona und in Portugal (Erasmus). Am liebsten lerne ich, indem ich Dinge baue, die man wirklich benutzen kann.",
    intereses: [
      { titulo: "Klettern", texto: "Kletterhalle und Bouldern." },
      { titulo: "Aufbau- und Managementspiele", texto: "Factorio, Cities: Skylines, Kerbal Space Program." },
      { titulo: "Manga, Anime und Film", texto: "Und viel Musik." },
      { titulo: "Sport", texto: "Ich trainiere für den Triathlon: Fitnessstudio, Laufen und Radfahren." },
    ],
    ahora: [
      "Libft abschließen und die Verteidigung an der 42 vorbereiten.",
      "1. Jahr DAM: Programmierung, Datenbanken und Systeme.",
      "Dieses Portfolio und meine Projekte verfeinern (Lernplattform und automatisierte Videos).",
      "Gerade meinen ersten Hackathon gemacht: NASA Space Apps Challenge 2026 mit dem Team Logos.",
      "Abgabe von Kronos, der Challenge von More Than A Hack 2027 (Talent Arena).",
    ],
    fecha: "November 2026",
  },
  fotos: {
    perfil: { alt: "Porträt von Zexu Guo, lächelnd, vor hellem Hintergrund", pie: "Zexu Guo, Barcelona" },
    eventoRetrato: { alt: "Zexu Guo mit verschränkten Armen auf einer Tech-Veranstaltung", pie: "Auf einer Tech-Veranstaltung, Barcelona" },
    evento: { alt: "Zexu Guo mit verschränkten Armen auf einer Tech-Veranstaltung", pie: "Auf einer Tech-Veranstaltung, Barcelona" },
    pitch: {
      alt: "Zexu Guo präsentiert mit Mikrofon neben seinem Team vor dem Publikum eines Hackathons",
      pie: "Präsentation mit dem Team Logos · NASA Space Apps Challenge 2026",
    },
  },
  proyectos: {
    "terra-vista": {
      nombre: "Terra Vista · NASA Space Apps Challenge 2026",
      resumen: "NASA-Hackathon mit dem Team Logos: Wo auf der Erde lässt sich eine konkrete Mond- oder Marsmission proben?",
      stack: ["Next.js", "TypeScript", "Three.js", "NASA-Daten"],
      alt: "Die Erde mit dem Mond daneben und nummerierten Analogstandorten; links der Text zur Mission",
      nota: "Titelbild: Screenshot der veröffentlichten Website",
      caso: {
        problema: "Karten von Analogstandorten fragen, welcher Ort dem Mond ähnelt. Wir fragen, wo sich eine konkrete Mission proben lässt.",
        hice: "Im Fünferteam: Website mit 3D-Globus, vier Missionen aus realen Kampagnen, jeder Standort Bedingung für Bedingung bewertet und ein Modus, um eine Basis auf echtem Gelände zu planen.",
        reto: "Dass jede Zahl ihre Quelle nennt, und klar zu trennen, was durch reale Kampagnen belegt und was nur berechnet ist.",
        resultado: "Pünktlich abgegeben und veröffentlicht, mit 19 neu vorgeschlagenen Regionen für weitere Forschung. Gewonnen haben wir nicht, aber das Projekt bleibt.",
      },
    },
    kronos: {
      nombre: "Kronos · More Than A Hack 2027 (Talent Arena)",
      resumen: "Bestimmt Frame für Frame anhand der Tracking-Daten eines Fußballspiels, welches Team den Ball hat.",
      stack: ["Python", "NumPy", "pandas", "Markow-Modelle"],
      alt: "Titelbild von Kronos: Fußballfeld in Perspektive mit roten und blauen Spielern und dem Ball",
      nota: "Titelbild: Illustration des Spielfelds auf Basis eines Spiels aus offenen Daten (SkillCorner), nicht aus der Challenge",
      caso: {
        problema: "Ein ganzes Spiel, 199.319 Frames – und in 41\u00a0% der Zeit wird der Ball nicht erkannt.",
        hice: "Ein Hidden-Markov-Modell mit drei Zuständen (Heim, Gast, ruhender Ball), dekodiert mit Viterbi, gestützt auf drei Signale: Nähe zum Ball, Formation der Teams und Hinweise auf Standardsituationen.",
        reto: "Die 12 Parameter nur mit anderen Spielen abzustimmen, ohne ein einziges Label aus dem Spiel der Challenge zu verwenden.",
        resultado: "In 10 zurückgehaltenen Spielen steigt die Metrik der Challenge (spellF1) von 0,408 auf 0,528. Abgabe am 17. November.",
      },
    },
    granja: {
      nombre: "Lernplattform fürs Programmieren",
      resumen: "Ein Spiel, in dem man Java und C lernt, indem man eine Farmdrohne programmiert. Der Code wird wirklich kompiliert.",
      stack: ["JavaScript", "Three.js", "Postgres", "Vercel"],
      alt: "Startbildschirm der Plattform: Inselkarte mit 10 Welten und Formular zur Kontoerstellung",
      nota: "Titelbild: Screenshot des öffentlichen Startbildschirms",
      caso: {
        problema: "Java und C üben, ohne etwas zu installieren, mit einer Bewertung ähnlich wie an der 42.",
        hice: "Editor im Browser, 40 Level in 10 Welten, Benutzerkonten, Spielstand in der Cloud und eine wöchentliche Liga.",
        reto: "Fremden Code sicher ausführen, mit einem geteilten kostenlosen Kontingent: Benutzer ohne Rechte, Warteschlange und Ausführungslimits pro Person.",
        resultado: "Live, mit 30 bestandenen automatisierten Tests. Ein Test mit einer echten Schulklasse steht noch aus.",
      },
    },
    "crm-leads": {
      nombre: "CRM zur Lead-Gewinnung",
      resumen: "Tool, um lokale Unternehmen ohne Website zu finden, zu bewerten und durch einen Sales-Funnel zu führen.",
      stack: ["JavaScript", "Vercel Functions", "Redis", "OpenStreetMap"],
      alt: "Schema: Suche nach Unternehmen, Lead-Bewertung, Sales-Funnel, Kalender und Rechnungen",
      nota: "Funktionsschema (ohne echte Daten)",
      caso: {
        problema: "Lokale Unternehmen ohne Website zu finden und nachzuverfolgen war mühsame, verstreute Handarbeit.",
        hice: "Suche auf Basis offener OpenStreetMap-Daten, Lead-Bewertung, Sales-Funnel, Kalender und Rechnungen.",
        reto: "Ohne Framework und ohne npm (HTML und JavaScript mit Serverless-Funktionen), mit Datenspeicherung in Redis in der Produktion bzw. in Dateien lokal.",
        resultado: "Läuft lokal, noch ohne echte Kunden. Nächster Schritt: Produktion prüfen und die API absichern.",
      },
    },
    "taller-crm": {
      nombre: "CRM für Reparaturwerkstätten",
      resumen: "Kunden, Reparaturen, Zahlungen, Abholschein mit QR-Code und öffentliche Statusseite für Kunden. Für mehrere Werkstätten.",
      stack: ["Next.js", "React", "Supabase"],
      alt: "Schema: Kunden und Reparaturen, Zahlungen, Abholschein mit QR-Code und öffentliche Statusseite",
      nota: "Funktionsschema (ohne echte Daten)",
      caso: {
        problema: "Eine Werkstatt muss Kunden, Reparaturen und Zahlungen im Blick behalten – ohne Tabellenkalkulation.",
        hice: "Kunden- und Reparaturakten, Kostenvoranschlag, Zahlungen und offene Beträge, druckbarer Abholschein mit QR-Code und eine öffentliche Statusseite.",
      },
    },
    trading: {
      nombre: "Algorithmischer Trading-Bot (Demokonto)",
      resumen: "Ein Sprachmodell schlägt Trades vor, eine in Code geschriebene Risikoschicht prüft sie. Nur mit Spielgeld.",
      stack: ["Python", "OKX API", "Claude API", "Tests"],
      alt: "Schema: Marktdaten, Vorschlag des LLM, Risikoschicht im Code und Order auf dem Demokonto",
      nota: "Funktionsschema (ohne Trades oder Kontostände)",
      caso: {
        problema: "Ein Sprachmodell für Anlageentscheidungen einsetzen, ohne dass es zu viel riskieren kann.",
        hice: "Das LLM schlägt vor, Risikoregeln im Code prüfen jede Order. Das Programm lehnt jedes Konto ab, das kein Demokonto ist.",
        reto: "Dass das lokale Portfolio immer mit dem der Börse übereinstimmt: automatischer Abgleich und Statuswarnungen.",
        resultado: "170 automatisierte Tests. Die Ergebnisse im Demokonto beruhen auf einer kleinen Stichprobe und sind nicht aussagekräftig.",
      },
    },
    videos: {
      nombre: "Automatisierte KI-Videopipeline",
      resumen: "Prototyp, der 60–75 s lange Hochformatvideos mit einer eigenen 3D-Figur erzeugt: Skript, Stimme, Szenen und Rendering.",
      stack: ["Three.js", "Remotion", "Python"],
      alt: "Drei Frames eines 3D-Animationsvideos mit einer Figur mit orangefarbener Mütze in einem Zug",
      nota: "Titelbild mit Frames aus einem Video, das die Pipeline selbst erzeugt hat",
      caso: {
        problema: "Kurze Hochformatvideos produzieren, ohne Geld für kostenpflichtige Tools auszugeben.",
        hice: "Ein Ablauf aus Skript, Stimme, 3D-Szenen mit eigener Figur und automatischem Rendering.",
        reto: "Stimme, Untertitel und Animation synchron zu halten.",
        resultado: "Erstes vollständiges 70-s-Video von Anfang bis Ende erzeugt; noch unveröffentlicht und mit Details zum Feinschliff.",
      },
    },
  },
  tambien: [
    "Persönlicher Web-Kalender (privat): Termine, Gewohnheiten und Erinnerungen mit Next.js, Prisma und Supabase; 105 Tests.",
    "Lokale KI mit Ollama: Qwen-Modelle mit 3B und 7B auf meinem Rechner, mit einer per Modelfile definierten Persona.",
    "Die Erde gerade jetzt: Karte mit NASA-Ereignissen (EONET-API), Übung für Hackathons.",
  ],
};

export default de;

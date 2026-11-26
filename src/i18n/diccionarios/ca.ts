import type { Diccionario } from "../tipos";

/** Textos en català. */
const ca: Diccionario = {
  meta: {
    titulo: "Zexu Guo — Portfolio",
    descripcion:
      "Zexu Guo, desenvolupador júnior a Barcelona (DAM i 42). Aplicacions web, bases de dades i eines per a petits negocis. Busco pràctiques o una primera feina júnior en remot.",
    descripcionCorta: "Desenvolupador júnior: aplicacions web, bases de dades i eines per a petits negocis.",
    sitio: "Portfolio de Zexu Guo",
    ogAlt: "Portfolio de Zexu Guo, desenvolupador júnior",
    puesto: "Desenvolupador júnior",
  },
  ui: {
    saltar: "Salta al contingut",
    navPrincipal: "Principal",
    nav: { trabajo: "Feina", sobreMi: "Sobre mi", contacto: "Contacte" },
    idioma: "Idioma",
    disponible: "Disponible",
    verTrabajo: "Veure la feina",
    heroFrase: "Desenvolupador júnior. Faig *aplicacions web* de la base de dades a la pantalla.",
    queHago: "(01) — Què faig",
    trabajoTitulo: "Feina *seleccionada*",
    verEnVivo: "Veure el projecte en directe",
    abrir: "Obre ↗",
    abrirEn: "Obre {titulo} en una pestanya nova",
    casoEstudio: "Cas d'estudi",
    caso: { problema: "Problema", hice: "Què vaig fer", reto: "Repte tècnic", resultado: "Resultat" },
    tambien: "També",
    herramientasTitulo: "Amb què *treballo*",
    formacion: "Formació",
    sobreTitulo: "Qui hi ha *al darrere*",
    sobreFrase: "Del maquinari i les xarxes *al programari.*",
    fuera: "Fora de la pantalla",
    ahoraMismo: "Ara mateix",
    actualizado: "Actualitzat el {fecha}",
    hackathonsFrase: "Aprenc millor *amb un termini* i un equip: per això vaig a hackathons.",
    arrastra: "Arrossega",
    siguienteFoto: "Foto següent",
    contactoBusco: "Busco pràctiques o una primera feina júnior en remot",
    hablamos: "*Parlem*?",
    escribir: "Escriu-me",
    copiarEmail: "Copia el correu",
    copiado: "Copiat ✓",
    guardarContacto: "Desa el contacte",
    volverArriba: "Torna a dalt ↑",
    noEncontrado: {
      codigo: "Error 404",
      titulo: "Aquesta pàgina no existeix",
      texto: "Potser l'enllaç està mal escrit o la pàgina s'ha mogut. Tot el portfolio és a la portada.",
      volver: "Torna a la portada",
    },
  },
  presentacion: { rol: "Desenvolupador júnior · Barcelona" },
  manifiesto:
    "Construeixo aplicacions web i eines *per a petits negocis,* de la base de dades a la pantalla. Aprenc a *42 Barcelona* i al DAM, i gairebé tot el que sé ho he après *construint coses que es fan servir.*",
  cifras: ["projectes amb cas d'estudi", "hackathons el 2026–2027", "tests automàtics als meus projectes", "funcions de C a Libft (42)"],
  tecnico: {
    intro:
      "Vaig començar pel maquinari i les xarxes i he anat a parar al programari, així que em moc igual de bé amb una base de dades que amb un servidor Linux. Gairebé tot el que sé ho he après muntant projectes reals.",
    stack: [
      { grupo: "Llenguatges", items: ["C", "Java", "Python", "JavaScript", "TypeScript", "SQL", "HTML i CSS"] },
      { grupo: "Web", items: ["Next.js", "React", "Tailwind CSS", "GSAP", "Three.js"] },
      { grupo: "Dades i núvol", items: ["PostgreSQL", "Supabase", "Redis", "Prisma", "NumPy i pandas", "Vercel"] },
      { grupo: "Sistemes i eines", items: ["Linux", "Shell", "Git i GitHub", "API REST", "Ollama (IA local)"] },
    ],
    formacion: [
      {
        titulo: "DAM · Desenvolupament d'Aplicacions Multiplataforma",
        lugar: "ITIC Barcelona · 1r curs, en curs",
        texto: "Programació, bases de dades, sistemes informàtics, llenguatges de marques, gestió empresarial (ERP/CRM) i anglès professional.",
      },
      {
        titulo: "42 Barcelona",
        lugar: "Escola de programació · en curs",
        texto: "No hi ha professors ni horaris: s'aprèn fent projectes i corregint-se entre estudiants. Piscine de Shell i C acabada i Libft feta (43 funcions de la biblioteca estàndard de C).",
      },
      {
        titulo: "SMX · Sistemes Microinformàtics i Xarxes",
        lugar: "Escola del Treball · cicle mitjà",
        texto: "Muntatge i manteniment d'equips, xarxes, sistemes operatius i seguretat informàtica.",
      },
    ],
    hackathons:
      "Hackathons: NASA Space Apps Challenge 2026 amb l'equip Logos (Terra Vista) i More Than A Hack 2027 de Talent Arena amb l'equip Kronos.",
  },
  sobreMi: {
    texto:
      "Soc el Zexu, de Barcelona. Vaig entrar a la informàtica pel maquinari i les xarxes i he anat a parar al programari. He treballat com a tècnic de suport i de sistemes, a Barcelona i a Portugal (Erasmus). M'agrada aprendre construint coses que es puguin fer servir.",
    intereses: [
      { titulo: "Escalada", texto: "Rocòdrom i bloc." },
      { titulo: "Jocs de gestió i construcció", texto: "Factorio, Cities: Skylines, Kerbal Space Program." },
      { titulo: "Manga, anime i cinema", texto: "I molta música." },
      { titulo: "Esport", texto: "Entreno per a triatló: gimnàs, córrer i ciclisme." },
    ],
    ahora: [
      "Acabant Libft i preparant-ne la defensa a 42.",
      "Fent 1r de DAM: programació, bases de dades i sistemes.",
      "Polint aquest portfolio i els meus projectes (plataforma educativa i vídeo automàtic).",
      "Acabo de fer el meu primer hackathon: NASA Space Apps Challenge 2026, amb l'equip Logos.",
      "Lliurant Kronos, el repte de More Than A Hack 2027 (Talent Arena).",
    ],
    fecha: "novembre de 2026",
  },
  fotos: {
    perfil: { alt: "Retrat del Zexu Guo somrient, sobre fons clar", pie: "Zexu Guo, Barcelona" },
    eventoRetrato: { alt: "El Zexu Guo amb els braços plegats en un esdeveniment tecnològic", pie: "En un esdeveniment tecnològic, Barcelona" },
    evento: { alt: "El Zexu Guo amb els braços plegats en un esdeveniment tecnològic", pie: "En un esdeveniment tecnològic, Barcelona" },
    pitch: {
      alt: "El Zexu Guo presentant amb micròfon, al costat del seu equip, davant del públic d'un hackathon",
      pie: "Presentant amb l'equip Logos · NASA Space Apps Challenge 2026",
    },
  },
  proyectos: {
    "terra-vista": {
      nombre: "Terra Vista · NASA Space Apps Challenge 2026",
      resumen: "Hackathon de la NASA amb l'equip Logos: on assajar a la Terra una missió concreta a la Lluna o a Mart.",
      stack: ["Next.js", "TypeScript", "Three.js", "Dades de la NASA"],
      alt: "La Terra amb la Lluna al costat i llocs anàlegs numerats; a l'esquerra, el text de la missió",
      nota: "Portada amb la captura del web publicat",
      caso: {
        problema: "Els mapes d'anàlegs pregunten quin lloc s'assembla a la Lluna. Nosaltres preguntem on es pot assajar una missió concreta.",
        hice: "En un equip de cinc: web amb globus 3D, quatre missions tretes de campanyes reals, cada lloc puntuat condició per condició i un mode per planificar una base sobre terreny real.",
        reto: "Que cada número digui d'on surt i separar el que està validat amb campanyes reals del que només està calculat.",
        resultado: "Lliurat a temps i publicat, amb 19 regions noves proposades per investigar. No vam guanyar, però ens n'hem endut el projecte.",
      },
    },
    kronos: {
      nombre: "Kronos · More Than A Hack 2027 (Talent Arena)",
      resumen: "Diu, fotograma a fotograma, quin equip té la pilota a partir del tracking d'un partit de futbol.",
      stack: ["Python", "NumPy", "pandas", "Models de Markov"],
      alt: "Portada de Kronos: camp de futbol en perspectiva amb jugadors vermells i blaus i la pilota",
      nota: "Portada: il·lustració del camp a partir d'un partit de dades obertes (SkillCorner), no del repte",
      caso: {
        problema: "Un partit sencer, 199.319 fotogrames, i la pilota no es detecta el 41 % del temps.",
        hice: "Un model ocult de Markov de tres estats (local, visitant, pilota aturada) descodificat amb Viterbi, amb tres pistes: proximitat a la pilota, forma dels equips i senyals de pilota aturada.",
        reto: "Ajustar els 12 paràmetres només amb altres partits, sense fer servir cap etiqueta del partit del repte.",
        resultado: "En 10 partits reservats, la mètrica del repte (spellF1) passa de 0,408 a 0,528. Lliurament el 17 de novembre.",
      },
    },
    granja: {
      nombre: "Plataforma educativa de programació",
      resumen: "Joc per aprendre Java i C programant un dron pagès. El codi es compila de veritat.",
      stack: ["JavaScript", "Three.js", "Postgres", "Vercel"],
      alt: "Pantalla d'entrada de la plataforma: mapa d'illes amb 10 mons i formulari per crear un compte",
      nota: "Portada amb la captura de la pantalla pública d'entrada",
      caso: {
        problema: "Practicar Java i C sense instal·lar res i amb una correcció semblant a la de 42.",
        hice: "Editor al navegador, 40 nivells en 10 mons, comptes, partida al núvol i lliga setmanal.",
        reto: "Executar codi d'altres sense risc i amb una quota gratuïta compartida: usuari sense privilegis, cua i límits d'execucions per persona.",
        resultado: "Desplegada, amb 30 tests automàtics superats. Falta provar-la amb una classe real.",
      },
    },
    "crm-leads": {
      nombre: "CRM de captació de leads",
      resumen: "Eina per trobar negocis locals sense web, puntuar-los i portar-los per un embut de vendes.",
      stack: ["JavaScript", "Vercel Functions", "Redis", "OpenStreetMap"],
      alt: "Esquema: cerca de negocis, puntuació del lead, embut de vendes, agenda i factures",
      nota: "Esquema de funcionament (sense dades reals)",
      caso: {
        problema: "Buscar negocis locals sense web i fer-ne el seguiment era una feina manual i dispersa.",
        hice: "Cercador sobre dades obertes d'OpenStreetMap, puntuació de leads, embut de vendes, agenda i factures.",
        reto: "Fer-ho sense framework ni npm (HTML i JavaScript amb funcions serverless) i desar les dades a Redis en producció o en fitxers en local.",
        resultado: "Funciona en local; encara sense clients reals. Següent pas: verificar la producció i reforçar l'API.",
      },
    },
    "taller-crm": {
      nombre: "CRM per a tallers de reparació",
      resumen: "Clients, reparacions, pagaments, resguard amb QR i seguiment públic per al client. Multitaller.",
      stack: ["Next.js", "React", "Supabase"],
      alt: "Esquema: clients i reparacions, pagaments, resguard amb QR i seguiment públic",
      nota: "Esquema de funcionament (sense dades reals)",
      caso: {
        problema: "Un taller necessita controlar clients, reparacions i cobraments sense fulls de càlcul.",
        hice: "Fitxes de client i de reparació, pressupost, pagaments i deute, resguard imprimible amb QR i una pàgina pública de seguiment.",
      },
    },
    trading: {
      nombre: "Bot de trading algorísmic (compte demo)",
      resumen: "Un model de llenguatge proposa operacions i una capa de risc escrita en codi les valida. Només diners ficticis.",
      stack: ["Python", "OKX API", "Claude API", "Tests"],
      alt: "Esquema: dades de mercat, proposta de l'LLM, capa de risc en codi i ordre en compte demo",
      nota: "Esquema de funcionament (sense operacions ni saldos)",
      caso: {
        problema: "Fer servir un model de llenguatge en decisions d'inversió sense que pugui arriscar més del compte.",
        hice: "L'LLM proposa i les regles de risc en codi validen cada ordre. El programa rebutja qualsevol compte que no sigui demo.",
        reto: "Que la cartera local coincideixi sempre amb la de l'exchange: conciliació automàtica i alertes d'estat.",
        resultado: "170 tests automàtics. Els resultats en demo són una mostra petita i no concloents.",
      },
    },
    videos: {
      nombre: "Pipeline de vídeo automatitzat amb IA",
      resumen: "Prototip que genera vídeos verticals de 60–75 s amb un personatge 3D propi: guió, veu, escenes i render.",
      stack: ["Three.js", "Remotion", "Python"],
      alt: "Tres fotogrames d'un vídeo d'animació 3D amb un personatge amb gorra taronja en un tren",
      nota: "Portada amb fotogrames d'un vídeo generat pel mateix pipeline",
      caso: {
        problema: "Produir vídeos curts verticals sense gastar en eines de pagament.",
        hice: "Un flux de guió, veu, escenes 3D amb un personatge propi i render automàtic.",
        reto: "Mantenir sincronitzats la veu, els subtítols i l'animació.",
        resultado: "Primer vídeo complet de 70 s generat de principi a fi; sense publicar i amb detalls per polir.",
      },
    },
  },
  tambien: [
    "Agenda web personal (privada): calendari, hàbits i records amb Next.js, Prisma i Supabase; 105 tests.",
    "IA local amb Ollama: models Qwen de 3B i 7B al meu ordinador, amb un personatge definit amb Modelfile.",
    "La Terra ara mateix: mapa amb esdeveniments de la NASA (API EONET), pràctica per a hackathons.",
  ],
};

export default ca;

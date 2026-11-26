import type { Diccionario } from "../tipos";

/** Textes en français. */
const fr: Diccionario = {
  meta: {
    titulo: "Zexu Guo — Portfolio",
    descripcion:
      "Zexu Guo, développeur junior à Barcelone (DAM et 42). Applications web, bases de données et outils pour les petites entreprises. Je cherche un stage ou un premier poste junior en télétravail.",
    descripcionCorta: "Développeur junior : applications web, bases de données et outils pour les petites entreprises.",
    sitio: "Portfolio de Zexu Guo",
    ogAlt: "Portfolio de Zexu Guo, développeur junior",
    puesto: "Développeur junior",
  },
  ui: {
    saltar: "Aller au contenu",
    navPrincipal: "Principal",
    nav: { trabajo: "Projets", sobreMi: "À propos", contacto: "Contact" },
    idioma: "Langue",
    disponible: "Disponible",
    verTrabajo: "Voir mes projets",
    heroFrase: "Développeur junior. Je crée des *applications web*, de la base de données jusqu’à l’écran.",
    queHago: "(01) — Ce que je fais",
    trabajoTitulo: "Projets *choisis*",
    verEnVivo: "Voir le projet en ligne",
    abrir: "Ouvrir ↗",
    abrirEn: "Ouvrir {titulo} dans un nouvel onglet",
    casoEstudio: "Étude de cas",
    caso: { problema: "Problème", hice: "Ce que j’ai fait", reto: "Défi technique", resultado: "Résultat" },
    tambien: "Aussi",
    herramientasTitulo: "Mes *outils*",
    formacion: "Formation",
    sobreTitulo: "Qui se cache *derrière*",
    sobreFrase: "Du matériel et des réseaux *au logiciel.*",
    fuera: "Loin de l’écran",
    ahoraMismo: "En ce moment",
    actualizado: "Mis à jour en {fecha}",
    hackathonsFrase: "J’apprends mieux *avec une échéance* et une équipe : c’est pour ça que je participe à des hackathons.",
    arrastra: "Faites glisser",
    siguienteFoto: "Photo suivante",
    contactoBusco: "Je cherche un stage ou un premier poste junior en télétravail",
    hablamos: "On en *parle* ?",
    escribir: "M’écrire",
    copiarEmail: "Copier l’e-mail",
    copiado: "Copié ✓",
    guardarContacto: "Enregistrer le contact",
    volverArriba: "Retour en haut ↑",
    noEncontrado: {
      codigo: "Erreur 404",
      titulo: "Cette page n’existe pas",
      texto: "Le lien est peut-être mal saisi, ou la page a été déplacée. Tout le portfolio se trouve sur la page d’accueil.",
      volver: "Retour à l’accueil",
    },
  },
  presentacion: { rol: "Développeur junior · Barcelone" },
  manifiesto:
    "Je crée des applications web et des outils *pour les petites entreprises,* de la base de données jusqu’à l’écran. J’apprends à *42 Barcelona* et en DAM, et presque tout ce que je sais, je l’ai appris *en construisant des choses qui servent vraiment.*",
  cifras: ["projets avec étude de cas", "hackathons en 2026–2027", "tests automatisés dans mes projets", "fonctions C dans Libft (42)"],
  tecnico: {
    intro:
      "J’ai commencé par le matériel et les réseaux avant de glisser vers le logiciel : je suis donc aussi à l’aise avec une base de données qu’avec un serveur Linux. Presque tout ce que je sais, je l’ai appris en montant de vrais projets.",
    stack: [
      { grupo: "Langages", items: ["C", "Java", "Python", "JavaScript", "TypeScript", "SQL", "HTML et CSS"] },
      { grupo: "Web", items: ["Next.js", "React", "Tailwind CSS", "GSAP", "Three.js"] },
      { grupo: "Données et cloud", items: ["PostgreSQL", "Supabase", "Redis", "Prisma", "NumPy et pandas", "Vercel"] },
      { grupo: "Systèmes et outils", items: ["Linux", "Shell", "Git et GitHub", "API REST", "Ollama (IA locale)"] },
    ],
    formacion: [
      {
        titulo: "DAM · Développement d’applications multiplateformes",
        lugar: "ITIC Barcelona · 1re année, en cours",
        texto: "Programmation, bases de données, systèmes informatiques, langages de balisage, gestion d’entreprise (ERP/CRM) et anglais professionnel.",
      },
      {
        titulo: "42 Barcelona",
        lugar: "École de programmation · en cours",
        texto: "Ni professeurs ni horaires : on apprend en réalisant des projets et en se corrigeant entre étudiants. Piscine Shell et C terminée et Libft réalisée (43 fonctions de la bibliothèque standard C).",
      },
      {
        titulo: "SMX · Systèmes micro-informatiques et réseaux",
        lugar: "Escola del Treball · formation professionnelle (niveau bac pro)",
        texto: "Montage et maintenance de matériel, réseaux, systèmes d’exploitation et sécurité informatique.",
      },
    ],
    hackathons:
      "Hackathons : NASA Space Apps Challenge 2026 avec l’équipe Logos (Terra Vista) et More Than A Hack 2027 de Talent Arena avec l’équipe Kronos.",
  },
  sobreMi: {
    texto:
      "Je m’appelle Zexu et je viens de Barcelone. Je suis entré dans l’informatique par le matériel et les réseaux, puis je me suis tourné peu à peu vers le logiciel. J’ai travaillé comme technicien support et systèmes, à Barcelone et au Portugal (Erasmus). J’aime apprendre en construisant des choses utilisables.",
    intereses: [
      { titulo: "Escalade", texto: "En salle et en bloc." },
      { titulo: "Jeux de gestion et de construction", texto: "Factorio, Cities: Skylines, Kerbal Space Program." },
      { titulo: "Manga, anime et cinéma", texto: "Et beaucoup de musique." },
      { titulo: "Sport", texto: "Je m’entraîne pour le triathlon : salle de sport, course à pied et vélo." },
    ],
    ahora: [
      "Je termine Libft et je prépare sa soutenance à 42.",
      "En 1re année de DAM : programmation, bases de données et systèmes.",
      "Je peaufine ce portfolio et mes projets (plateforme éducative et vidéo automatisée).",
      "Je viens de faire mon premier hackathon : NASA Space Apps Challenge 2026, avec l’équipe Logos.",
      "Je rends Kronos, le défi de More Than A Hack 2027 (Talent Arena).",
    ],
    fecha: "novembre 2026",
  },
  fotos: {
    perfil: { alt: "Portrait de Zexu Guo souriant, sur fond clair", pie: "Zexu Guo, Barcelone" },
    eventoRetrato: { alt: "Zexu Guo les bras croisés lors d’un événement tech", pie: "Lors d’un événement tech, Barcelone" },
    evento: { alt: "Zexu Guo les bras croisés lors d’un événement tech", pie: "Lors d’un événement tech, Barcelone" },
    pitch: {
      alt: "Zexu Guo présentant au micro, aux côtés de son équipe, devant le public d’un hackathon",
      pie: "Pitch avec l’équipe Logos · NASA Space Apps Challenge 2026",
    },
  },
  proyectos: {
    "terra-vista": {
      nombre: "Terra Vista · NASA Space Apps Challenge 2026",
      resumen: "Hackathon de la NASA avec l’équipe Logos : où répéter sur Terre une mission précise vers la Lune ou Mars.",
      stack: ["Next.js", "TypeScript", "Three.js", "Données de la NASA"],
      alt: "La Terre avec la Lune à côté et des sites analogues numérotés ; à gauche, le texte de la mission",
      nota: "Couverture : capture du site publié",
      caso: {
        problema: "Les cartes d’analogues demandent quel lieu ressemble à la Lune. Nous, on s’est demandé où l’on peut répéter une mission précise.",
        hice: "Dans une équipe de cinq : un site avec un globe 3D, quatre missions tirées de campagnes réelles, chaque site noté critère par critère et un mode pour planifier une base sur un terrain réel.",
        reto: "Faire en sorte que chaque chiffre indique sa source, et distinguer ce qui est validé par des campagnes réelles de ce qui est seulement calculé.",
        resultado: "Livré à temps et publié, avec 19 nouvelles régions proposées pour la recherche. On n’a pas gagné, mais on a gardé le projet.",
      },
    },
    kronos: {
      nombre: "Kronos · More Than A Hack 2027 (Talent Arena)",
      resumen: "Indique, image par image, quelle équipe a le ballon à partir des données de tracking d’un match de football.",
      stack: ["Python", "NumPy", "pandas", "Modèles de Markov"],
      alt: "Couverture de Kronos : terrain de football en perspective avec des joueurs rouges et bleus et le ballon",
      nota: "Couverture : illustration du terrain d’après un match en données ouvertes (SkillCorner), pas celui du défi",
      caso: {
        problema: "Un match entier, 199 319 images, et le ballon n’est pas détecté 41 % du temps.",
        hice: "Un modèle de Markov caché à trois états (domicile, extérieur, ballon arrêté) décodé avec Viterbi, à partir de trois indices : proximité du ballon, organisation des équipes et signaux de phase arrêtée.",
        reto: "Ajuster les 12 paramètres uniquement sur d’autres matchs, sans utiliser la moindre étiquette du match du défi.",
        resultado: "Sur 10 matchs mis de côté, la métrique du défi (spellF1) passe de 0,408 à 0,528. Rendu le 17 novembre.",
      },
    },
    granja: {
      nombre: "Plateforme éducative de programmation",
      resumen: "Un jeu pour apprendre Java et C en programmant un drone agricole. Le code est réellement compilé.",
      stack: ["JavaScript", "Three.js", "Postgres", "Vercel"],
      alt: "Écran d’accueil de la plateforme : carte d’îles avec 10 mondes et formulaire de création de compte",
      nota: "Couverture : capture de l’écran d’accueil public",
      caso: {
        problema: "S’exercer en Java et en C sans rien installer, avec une correction proche de celle de 42.",
        hice: "Éditeur dans le navigateur, 40 niveaux répartis sur 10 mondes, comptes, sauvegarde dans le cloud et ligue hebdomadaire.",
        reto: "Exécuter le code des autres sans risque, avec un quota gratuit partagé : utilisateur sans privilèges, file d’attente et limites d’exécution par personne.",
        resultado: "Déployée, avec 30 tests automatisés au vert. Reste à la tester avec une vraie classe.",
      },
    },
    "crm-leads": {
      nombre: "CRM de prospection",
      resumen: "Un outil pour trouver des commerces locaux sans site web, les noter et les faire avancer dans un tunnel de vente.",
      stack: ["JavaScript", "Vercel Functions", "Redis", "OpenStreetMap"],
      alt: "Schéma : recherche de commerces, scoring du prospect, tunnel de vente, agenda et factures",
      nota: "Schéma de fonctionnement (sans données réelles)",
      caso: {
        problema: "Chercher des commerces locaux sans site web et assurer leur suivi était un travail manuel et éparpillé.",
        hice: "Moteur de recherche sur les données ouvertes d’OpenStreetMap, scoring des prospects, tunnel de vente, agenda et factures.",
        reto: "Le faire sans framework ni npm (HTML et JavaScript avec des fonctions serverless), en stockant les données dans Redis en production ou dans des fichiers en local.",
        resultado: "Fonctionne en local ; pas encore de vrais clients. Prochaine étape : vérifier la production et renforcer l’API.",
      },
    },
    "taller-crm": {
      nombre: "CRM pour ateliers de réparation",
      resumen: "Clients, réparations, paiements, reçu avec QR code et suivi public pour le client. Multi-atelier.",
      stack: ["Next.js", "React", "Supabase"],
      alt: "Schéma : clients et réparations, paiements, reçu avec QR code et suivi public",
      nota: "Schéma de fonctionnement (sans données réelles)",
      caso: {
        problema: "Un atelier doit suivre ses clients, ses réparations et ses encaissements sans tableur.",
        hice: "Fiches client et réparation, devis, paiements et impayés, reçu imprimable avec QR code et page publique de suivi.",
      },
    },
    trading: {
      nombre: "Bot de trading algorithmique (compte démo)",
      resumen: "Un modèle de langage propose des opérations et une couche de risque écrite en code les valide. Argent fictif uniquement.",
      stack: ["Python", "OKX API", "Claude API", "Tests"],
      alt: "Schéma : données de marché, proposition du LLM, couche de risque en code et ordre sur un compte démo",
      nota: "Schéma de fonctionnement (sans opérations ni soldes)",
      caso: {
        problema: "Utiliser un modèle de langage pour des décisions d’investissement sans qu’il puisse prendre trop de risques.",
        hice: "Le LLM propose et les règles de risque codées valident chaque ordre. Le programme refuse tout compte qui n’est pas un compte démo.",
        reto: "Faire en sorte que le portefeuille local corresponde toujours à celui de l’exchange : rapprochement automatique et alertes d’état.",
        resultado: "170 tests automatisés. Les résultats en démo portent sur un petit échantillon et ne sont pas concluants.",
      },
    },
    videos: {
      nombre: "Pipeline vidéo automatisé par IA",
      resumen: "Prototype qui génère des vidéos verticales de 60 à 75 s avec un personnage 3D original : script, voix, scènes et rendu.",
      stack: ["Three.js", "Remotion", "Python"],
      alt: "Trois images d’une vidéo d’animation 3D avec un personnage à casquette orange dans un train",
      nota: "Couverture : images d’une vidéo générée par le pipeline lui-même",
      caso: {
        problema: "Produire des vidéos verticales courtes sans payer d’outils.",
        hice: "Une chaîne script, voix, scènes 3D avec un personnage original et rendu automatique.",
        reto: "Garder la voix, les sous-titres et l’animation synchronisés.",
        resultado: "Première vidéo complète de 70 s générée de bout en bout ; non publiée, avec des détails à peaufiner.",
      },
    },
  },
  tambien: [
    "Agenda web personnel (privé) : calendrier, habitudes et souvenirs avec Next.js, Prisma et Supabase ; 105 tests.",
    "IA locale avec Ollama : modèles Qwen 3B et 7B sur ma machine, avec un personnage défini via un Modelfile.",
    "La Terre en ce moment : carte des événements de la NASA (API EONET), entraînement pour les hackathons.",
  ],
};

export default fr;

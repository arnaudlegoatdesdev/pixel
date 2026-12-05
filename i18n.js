/* Pix'el — traduction français / anglais.
   La page est écrite en français. Ce script remplace chaque texte par sa
   traduction anglaise (et inversement), sans recharger la page.
   La langue est choisie dans <head> : choix enregistré, sinon ?lang=,
   sinon langue du navigateur (français si elle commence par « fr »,
   anglais pour tout le reste). */

(function () {
  const EN = {
  "Aller au contenu": "Skip to content",
  "Présentation": "Overview",
  "Distinctions": "Awards",
  "Concept": "Concept",
  "Fonctionnement": "How it works",
  "Simulation": "Simulation",
  "Usages": "Uses",
  "Vidéos": "Videos",
  "Nous contacter": "Contact us",
  "Menu": "Menu",
  "Pix'el,": "Pix'el,",
  "La surface efficace.": "The efficient surface.",
  "Pix'el est une surface thermique modulaire, sans gaz frigorifique ni compresseur. Elle chauffe ou refroidit uniquement les zones où un objet est posé, et laisse le reste au repos.": "Pix'el is a modular thermal surface with no refrigerant gas and no compressor. It heats or cools only the zones where an object is placed, and leaves the rest idle.",
  "Voir la présentation": "Watch the presentation",
  "Médaille d’or et Prix Léonard de Vinci": "Gold Medal and Leonardo da Vinci Prize",
  "Concours Lépine International Paris 2024": "Concours Lépine International Paris 2024",
  "pixels actifs sur 24": "active pixels out of 24",
  "Les": "The other",
  "autres ne consomment rien.": "use no power at all.",
  "Ouvrir la présentation au format MP4": "Open the presentation as an MP4 file",
  "Voir plus de vidéos": "See more videos",
  "Médaille d'or et Prix Léonard de Vinci.": "Gold Medal and Leonardo da Vinci Prize.",
  "Au Concours Lépine 2024, Pix'el a reçu la Médaille d'or et le Prix Léonard de Vinci, décerné par Comexposium.": "At the Concours Lépine 2024, Pix'el received the Gold Medal and the Leonardo da Vinci Prize, awarded by Comexposium.",
  "Décerné à": "Awarded to",
  "David Flion": "David Flion",
  "Pour": "For",
  "Système de maintien au chaud et/ou au froid": "System for keeping things hot and/or cold",
  "Voir le palmarès officiel": "See the official results",
  "Remise du Prix Léonard de Vinci, Paris 2024.": "Leonardo da Vinci Prize ceremony, Paris 2024.",
  "La Médaille d'or du Concours Lépine.": "The Concours Lépine Gold Medal.",
  "Le diplôme, n° 015.": "The diploma, no. 015.",
  "Qu'est-ce qu'un Pix'el ?": "What is a Pix'el?",
  "Une surface thermique intelligente, zone par zone.": "A smart thermal surface, zone by zone.",
  "Pix'el est un système flexible et polyvalent de maintien au chaud ou au frais. Il s'active en présence d'un objet à réchauffer ou à refroidir, peu importe sa matière, et peut aussi se commander manuellement.": "Pix'el is a flexible, versatile system for keeping things hot or cool. It turns on when an object to be warmed or cooled is present, whatever its material, and can also be controlled manually.",
  "Chaque module fonctionne de manière indépendante et peut être associé à d'autres modules identiques, afin de composer une surface adaptée au contexte.": "Each module works independently and can be combined with other identical modules to build a surface suited to its setting.",
  "Ni gaz frigorifique, ni compresseur.": "No refrigerant gas, no compressor.",
  "Le chaud comme le froid viennent d'un module à semi-conducteurs, fixé sous la plaque. Pas de circuit frigorifique, pas de fluide à recharger.": "Both heat and cold come from a semiconductor module fixed under the plate. No refrigeration circuit, no fluid to refill.",
  "Aucun gaz frigorifique": "No refrigerant gas",
  "Aucun compresseur": "No compressor",
  "Aucune résistance électrique": "No heating element",
  "Une technologie pensée pour consommer juste.": "Technology designed to use only the energy it needs.",
  "Innovation": "Innovation",
  "Pix'el s'active par zones indépendantes et détecte automatiquement les objets. Il chauffe ou refroidit sans gaz frigorifique, sans compresseur et sans résistance électrique.": "Pix'el turns on zone by zone and detects objects automatically. It heats or cools with no refrigerant gas, no compressor and no heating element.",
  "Éco-contrôle": "Eco-control",
  "Pix'el fonctionne uniquement lorsque c'est nécessaire. Plus besoin d'allumer toute une surface : seules les zones utiles sont activées.": "Pix'el only runs when it's needed. No need to power a whole surface: only the zones in use are turned on.",
  "Modularité": "Modularity",
  "Les modules se combinent entre eux pour former une plaque plus grande, tout en conservant un fonctionnement indépendant.": "Modules combine with one another to form a larger plate, while each keeps working independently.",
  "En détails": "In detail",
  "La simplicité en façade, la précision sous la surface.": "Simple on the surface, precise underneath.",
  "Vue éclatée d'un pixel : la plaque de diffusion au-dessus du module à semi-conducteurs, qui intègre le détecteur de présence et la connexion Wi-Fi.": "Exploded view of a pixel: the diffusion plate above the semiconductor module, which includes the presence sensor and the Wi-Fi connection.",
  "Plaque de diffusion": "Diffusion plate",
  "Module à semi-conducteurs": "Semiconductor module",
  "Wi-Fi": "Wi-Fi",
  "Détecteur de présence": "Presence sensor",
  "Une plaque en matériau conducteur thermique.": "A plate made of thermally conductive material.",
  "Piloté par microprocesseur, fixé directement sous la plaque.": "Controlled by a microprocessor, fixed directly under the plate.",
  "Intégré au module thermostat, il repère l'objet posé sur la surface.": "Built into the thermostat module, it detects any object placed on the surface.",
  "Application Wi-Fi": "Wi-Fi app",
  "Plusieurs modes de fonctionnement, commandables à distance ou manuellement.": "Several operating modes, controlled remotely or by hand.",
  "Température précise": "Precise temperature",
  "Le choix d'une température précise, sans gaz frigorifique ni compresseur.": "Set a precise temperature, with no refrigerant gas and no compressor.",
  "Rétroéclairage": "Backlighting",
  "Les zones actives s'éclairent : en bleu pour le froid, en rouge pour le chaud.": "Active zones light up: blue for cold, red for hot.",
  "Le prototype": "The prototype",
  "Sur la vraie surface.": "On the real surface.",
  "Le prototype en fonctionnement. En mode froid, le givre se forme sur les zones actives et s'arrête à leurs bords. Le reste de la plaque ne bouge pas.": "The prototype at work. In cold mode, frost forms on the active zones and stops at their edges. The rest of the plate stays unchanged.",
  "Toute la surface en mode froid, zone par zone.": "The whole surface in cold mode, zone by zone.",
  "Une seule zone activée : le givre s'arrête à ses bords.": "A single active zone: the frost stops at its edges.",
  "Glaçons posés sur des zones froides.": "Ice cubes on cold zones.",
  "Mode chaud sous des barquettes surgelées.": "Hot mode under frozen food trays.",
  "Composez votre propre surface thermique.": "Build your own thermal surface.",
  "Choisissez un mode, puis cliquez ou glissez sur les pixels pour activer des zones chaudes ou froides. Vous pouvez mélanger les deux sur la même surface.": "Choose a mode, then click or drag across the pixels to turn on hot or cold zones. You can mix both on the same surface.",
  "Chaud": "Hot",
  "Froid": "Cold",
  "Effacer": "Erase",
  "Réinitialiser": "Reset",
  "chaud": "hot",
  "froid": "cold",
  "au repos, sans consommation": "idle, using no power",
  "Comment ça marche ?": "How does it work?",
  "Chaque pixel est un module indépendant : il peut chauffer, refroidir, ou rester inactif. La surface s'adapte à votre besoin sans dépenser d'énergie pour les zones non utilisées.": "Each pixel is an independent module: it can heat, cool, or stay off. The surface adapts to what you need without spending energy on unused zones.",
  "Une zone chaude maintient un plat ou une tasse à bonne température.": "A hot zone keeps a dish or a cup at the right temperature.",
  "Une zone froide rafraîchit boissons, desserts et entrées.": "A cold zone keeps drinks, desserts and starters cool.",
  "Un pixel éteint ne consomme rien.": "A pixel that's off uses no power.",
  "Sur un vrai Pix'el, la détection de présence active les zones automatiquement dès qu'un objet y est posé, et une application mobile permet de piloter la surface à distance. Les espaces entre les pixels sont aussi bien plus fins qu'ici.": "On a real Pix'el, presence detection turns zones on automatically as soon as an object is placed on them, and a mobile app lets you control the surface remotely. The gaps between pixels are also much thinner than here.",
  "Applications": "Applications",
  "Partout où il faut la bonne température, au bon endroit.": "Wherever you need the right temperature, in the right place.",
  "La restauration est l'exemple le plus parlant, mais Pix'el ne se limite pas à la nourriture. Il sert partout où une surface doit garder quelque chose au chaud ou au frais, à une température précise.": "Food service is the most obvious example, but Pix'el isn't limited to food. It works wherever a surface needs to keep something hot or cool at a precise temperature.",
  "Professionnels": "Professionals",
  "Restauration, artisanat, industrie, santé.": "Hospitality, craft, industry, healthcare.",
  "Hôtellerie, restauration et cafés": "Hotels, restaurants and cafés",
  "Traiteurs, buffets et présentoirs en salle": "Caterers, buffets and display counters",
  "Chocolatiers et artisans": "Chocolate makers and artisans",
  "Industrie": "Industry",
  "Médical et pharmaceutique": "Medical and pharmaceutical",
  "Particuliers": "Home",
  "Pour la maison et le jardin.": "For the home and garden.",
  "Plan de travail": "Worktop",
  "Table": "Table",
  "Mobilier de jardin": "Garden furniture",
  "Comptoir intelligent": "Smart counter",
  "Pix'el ouvre la voie à des surfaces réactives, chauffantes et rafraîchissantes à volonté, capables de s'adapter à des besoins très différents sans multiplier les équipements.": "Pix'el opens the way to responsive surfaces that heat and cool at will, able to adapt to very different needs without multiplying equipment.",
  "Pix'el en situation.": "Pix'el in action.",
  "Quelques scènes filmées sur la surface. Les nouvelles vidéos sont publiées sur Instagram et TikTok.": "A few scenes filmed on the surface. New videos are posted on Instagram and TikTok.",
  "Instagram": "Instagram",
  "TikTok": "TikTok",
  "Ouvrir la vidéo au format MP4": "Open the video as an MP4 file",
  "Chaud et froid, en même temps": "Hot and cold at the same time",
  "La pizza reste chaude, la canette reste fraîche, sur la même table.": "The pizza stays hot and the can stays cool, on the same table.",
  "19 s": "19 s",
  "Une soirée sur la même table": "An evening on one table",
  "De l'apéritif à 19 h au dernier café à 23 h, la surface suit le repas.": "From drinks at 7 pm to the last coffee at 11 pm, the surface follows the meal.",
  "24 s": "24 s",
  "Dessinez sur votre téléphone": "Draw on your phone",
  "Les pixels choisis dans l'application s'allument sur la table.": "The pixels you pick in the app light up on the table.",
  "23 s": "23 s",
  "Démonstration sur le stand": "Live demo at the stand",
  "La surface Pix'el présentée et testée en direct.": "The Pix'el surface presented and tested live.",
  "1 min 25": "1 min 25 s",
  "Contact": "Contact",
  "Vous voulez en savoir plus sur Pix'el ?": "Want to know more about Pix'el?",
  "Imaginé et développé par David Flion, Pix'el est aujourd'hui présenté aux professionnels, aux partenaires et aux personnes curieuses de découvrir cette surface intelligente.": "Designed and developed by David Flion, Pix'el is now being presented to professionals, partners and anyone curious to discover this smart surface.",
  "Écrivez-nous": "Write to us",
  "marketing@pixeloff.net": "marketing@pixeloff.net",
  "Envoyer un e-mail": "Send an email",
  "Suivez Pix'el": "Follow Pix'el",
  "Palmarès officiel Concours Lépine 2024": "Official Concours Lépine 2024 results",
  "Pix'el, retour à l'accueil": "Pix'el, back to home",
  "Pix'el": "Pix'el",
  "Sections du site": "Site sections",
  "Concours Lépine": "Concours Lépine",
  "Animation : une surface Pix'el de 24 pixels active le chaud sous un plat et le froid sous une boisson": "Animation: a 24-pixel Pix'el surface turns on heat under a dish and cold under a drink",
  "Remise du Prix Léonard de Vinci au Concours Lépine 2024 : quatre personnes posent, deux tiennent le diplôme, une autre présente la médaille.": "Leonardo da Vinci Prize ceremony at the Concours Lépine 2024: four people pose, two hold the diploma, another shows the medal.",
  "Le diplôme du Concours Lépine International Paris 2024 : Prix Léonard de Vinci décerné à David Flion pour un système de maintien au chaud et/ou au froid.": "The Concours Lépine International Paris 2024 diploma: Leonardo da Vinci Prize awarded to David Flion for a system for keeping things hot and/or cold.",
  "La plaque du prototype couverte de givre, zone par zone, avec des voyants bleus allumés.": "The prototype plate covered in frost, zone by zone, with blue lights on.",
  "Une seule zone givrée au milieu d'une plaque de verre restée transparente.": "A single frosted zone in the middle of a glass plate that stays clear.",
  "Des glaçons et un ramequin posés sur une surface givrée.": "Ice cubes and a ramekin on a frosted surface.",
  "Deux barquettes surgelées posées sur la plaque, entourées de voyants rouges.": "Two frozen food trays on the plate, surrounded by red lights.",
  "Mode d'activation": "Activation mode",
  "Surface interactive Pix'el, 32 pixels": "Interactive Pix'el surface, 32 pixels",
  "Lire la vidéo : Chaud et froid, en même temps": "Play video: Hot and cold at the same time",
  "Lire la vidéo : Une soirée sur la même table": "Play video: An evening on one table",
  "Lire la vidéo : Dessinez sur votre téléphone": "Play video: Draw on your phone",
  "Lire la vidéo : Démonstration sur le stand": "Play video: Live demo at the stand",
  "Réseaux sociaux": "Social media",
  "Pix'el sur Instagram": "Pix'el on Instagram",
  "Pix'el sur TikTok": "Pix'el on TikTok",
  "Plat chaud": "Hot dish",
  "Boisson": "Drink",
  "Pizza": "Pizza",
  "Canette": "Can",
  "Dessert": "Dessert",
  "Tasse": "Cup",
  "Eau": "Water",
  "chauds": "hot",
  "froids": "cold",
  "éteint": "off",
  "Présentation vidéo, 42 secondes": "Video presentation, 42 seconds",
  "Une surface à 48 zones en action.": "A 48-zone surface in action.",
  "Le froid sous le saumon, le chaud sous la cocotte : chaque zone est indépendante, et les autres ne consomment rien. Les premières scènes sont une visualisation du concept ; la vidéo se termine sur le prototype réel.": "Cold under the salmon, heat under the casserole: each zone is independent, and the others use no power. The opening scenes are a concept visualisation; the video ends with the real prototype."
};

  const FR = {};
  Object.keys(EN).forEach((fr) => {
    if (!(EN[fr] in FR)) FR[EN[fr]] = fr;
  });
  // Formes du pluriel français, rétablies par script.js selon le nombre.
  FR.hot = "chaud";
  FR.cold = "froid";

  const META = {
    fr: {
      title: "Pix'el | Surface thermique intelligente chaud froid",
      description: document.querySelector('meta[name="description"]')?.content || "",
      toggle: "EN",
      toggleLabel: "Switch to English",
    },
    en: {
      title: "Pix'el | Smart hot and cold thermal surface",
      description: "Pix'el is a smart thermal surface that keeps things hot or cold, with no refrigerant gas and no compressor. Designed by David Flion, it won the Leonardo da Vinci Prize at the Concours Lépine 2024.",
      toggle: "FR",
      toggleLabel: "Passer en français",
    },
  };

  const ATTRS = ["alt", "aria-label", "title"];
  const norm = (s) => s.replace(/\s+/g, " ").trim();

  const swap = (value, lang) => {
    const key = norm(value);
    if (!key) return value;
    const next = (lang === "en" ? EN : FR)[key];
    if (next === undefined || next === key) return value;
    const lead = value.match(/^\s*/)[0];
    const trail = value.match(/\s*$/)[0];
    return lead + next + trail;
  };

  const translate = (root, lang) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) =>
        n.parentElement && n.parentElement.closest("script, style") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((n) => {
      const next = swap(n.nodeValue, lang);
      if (next !== n.nodeValue) n.nodeValue = next;
    });
    root.querySelectorAll("[alt], [aria-label], [title]").forEach((el) => {
      ATTRS.forEach((attr) => {
        const value = el.getAttribute(attr);
        if (value === null) return;
        const next = swap(value, lang);
        if (next !== value) el.setAttribute(attr, next);
      });
    });
  };

  const html = document.documentElement;
  let current = "fr";

  const apply = (lang, { save = false } = {}) => {
    current = lang === "en" ? "en" : "fr";
    html.lang = current;
    translate(document.body, current);
    // Vidéos qui existent en deux langues (data-src-fr / data-src-en).
    document.querySelectorAll("video[data-src-en]").forEach((video) => {
      const src = video.dataset[current === "en" ? "srcEn" : "srcFr"];
      const poster = video.dataset[current === "en" ? "posterEn" : "posterFr"];
      const source = video.querySelector("source");
      const now = video.getAttribute("src") || (source && source.getAttribute("src"));
      if (!src || now === src) return;
      // On remplace la vidéo par son attribut src (plus fiable que <source>, surtout sur Safari).
      video.pause();
      video.querySelectorAll("source").forEach((s) => s.remove());
      video.setAttribute("src", src);
      if (poster) video.setAttribute("poster", poster);
      video.querySelectorAll("a[href]").forEach((a) => a.setAttribute("href", src));
      video.load();
    });
    document.title = META[current].title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", META[current].description);
    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.textContent = META[current].toggle;
      btn.setAttribute("aria-label", META[current].toggleLabel);
      btn.setAttribute("lang", current === "fr" ? "en" : "fr");
    });
    if (save) {
      try { localStorage.setItem("pixel-lang", current); } catch (e) { /* stockage indisponible */ }
    }
    html.classList.remove("i18n-pending");
    document.dispatchEvent(new CustomEvent("pixel:lang", { detail: { lang: current } }));
  };

  window.pixelI18n = {
    get lang() { return current; },
    // Texte écrit par script.js : on lui donne la forme française, il est traduit ici.
    t: (fr) => (current === "en" && EN[fr] !== undefined ? EN[fr] : fr),
    apply,
  };

  document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => apply(current === "fr" ? "en" : "fr", { save: true }));
  });

  apply(html.lang === "en" ? "en" : "fr");
})();

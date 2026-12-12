import type {
  FooterColumn,
  NavLinkItem,
  SkuId,
  SkuItem,
  StockistItem,
  UseCaseItem,
} from "@/types/brand";

export const PALETTE = {
  bgPink: "#F8C8DC",
  bgPlum: "#3B122B",
  bgOrange: "#F4602A",
  bgKraft: "#C69C6D",
  inkKraft: "#241612",
  inkCream: "#FFF7F0",
  tapeCream: "#F3E7C9",
  accentLime: "#B8E92D",
  accentYellow: "#F7D131",
  accentCyan: "#34C6F4",
  accentCoral: "#F24C4C",
  accentCobalt: "#2952E3",
} as const;

export const PRELOADER_BANDS: readonly string[] = [
  "#F4602A",
  "#F7D131",
  "#B8E92D",
  "#34C6F4",
  "#2952E3",
  "#F8C8DC",
  "#3B122B",
] as const;

export const BRAND = {
  name: "BOBINE & FILS",
  tagline: "ON EST LÀ POUR TENIR BON",
  heroLine1Prefix: "ON EST",
  heroBadgeText: "QUI TIENT",
  heroLine1Suffix: "LÀ POUR",
  heroLine2: "TENIR BON",
  valueProp:
    "Rubans adhésifs professionnels et créatifs — conçus pour créer, réparer et protéger sans lâcher.",
  primaryCta: {
    label: "Découvrir la gamme",
    href: "#spotlight",
  },
  secondaryCta: {
    label: "Où nous trouver",
    href: "#retailers",
  },
  skipLinkLabel: "Aller au contenu principal",
  navAriaLabel: "Navigation principale",
  mobileMenuLabel: "MENU",
  mobileMenuCloseLabel: "FERMER",
  mobileMenuAriaLabel: "Ouvrir le menu de navigation",
  mobileMenuCloseAriaLabel: "Fermer le menu de navigation",
} as const;

export const DEFAULT_SKU_ID: SkuId = "ruban-peintre";

export const SKUS: readonly SkuItem[] = [
  {
    id: "adhesif-colis",
    name: "ADHÉSIF COLIS",
    tabLabel: "Adhésif Colis",
    subtitle: "L'EMBALLEUR",
    category: "Packaging & Heavy Hold",
    accentColor: PALETTE.accentLime,
    coreColor: PALETTE.bgKraft,
    spotlightBg: "#1B5E3A",
    spotlightInk: PALETTE.inkCream,
    badgeInk: PALETTE.inkKraft,
    rimText: "ADHÉSIF COLIS • BOBINE & FILS •",
    specs: {
      width: "48 mm",
      length: "66 m",
      adhesion: "Haute ténacité (32 N/cm)",
      finish: "Polypropylène renforcé silencieux",
    },
    description:
      "Pensé pour les cartons bien chargés, les déménagements musclés et les expéditions qui traversent la France sans broncher. Déroulement fluide sans grincement et prise immédiate sur kraft brut ou recyclé.",
    ctaLabel: "DÉCOUVRIR",
    cards: [
      {
        id: "colis-card-1",
        title: "TENUE LONGUE DISTANCE",
        caption: "Scelle 120 cartons standards sans amorce de décollement ni bruit strident.",
        tiltDeg: -4,
        variant: "photo",
      },
      {
        id: "colis-card-2",
        title: "ASTUCE D'ATELIER",
        caption: "Croisez deux bandes en H sur le fond du colis pour doubler la résistance.",
        tiltDeg: 3.5,
        variant: "tip",
      },
    ],
  },
  {
    id: "ruban-peintre",
    name: "RUBAN PEINTRE",
    tabLabel: "Ruban Peintre",
    subtitle: "LE CRÉATIF",
    category: "Clean-Edge Masking & Craft",
    accentColor: PALETTE.accentYellow,
    coreColor: PALETTE.bgKraft,
    spotlightBg: PALETTE.bgOrange,
    spotlightInk: PALETTE.inkKraft,
    badgeInk: PALETTE.inkKraft,
    rimText: "RUBAN PEINTRE • BOBINE & FILS •",
    specs: {
      width: "38 mm",
      length: "50 m",
      adhesion: "Douce contrôlée (14 N/cm)",
      finish: "Papier crêpé japonais Washi",
    },
    description:
      "Des lignes nettes au millimètre près sur mur peint, bois, toile ou papier aquarelle. Il bloque les bavures sans jamais arracher la couche inférieure, même après 14 jours en place.",
    ctaLabel: "DÉCOUVRIR",
    cards: [
      {
        id: "peintre-card-1",
        title: "BORDS ULTRA-NETS",
        caption: "Fibre Washi fine qui empêche toute infiltration de peinture acrylique ou glycéro.",
        tiltDeg: -3.5,
        variant: "photo",
      },
      {
        id: "peintre-card-2",
        title: "RETRAIT SANS TRACE",
        caption: "Décollez à 45° pendant que la seconde couche sèche pour un trait chirurgical.",
        tiltDeg: 4,
        variant: "spec",
      },
    ],
  },
  {
    id: "double-face",
    name: "DOUBLE FACE",
    tabLabel: "Double Face",
    subtitle: "L'INVISIBLE",
    category: "Invisible Mounting",
    accentColor: PALETTE.accentCyan,
    coreColor: PALETTE.bgKraft,
    spotlightBg: PALETTE.accentCobalt,
    spotlightInk: PALETTE.inkCream,
    badgeInk: PALETTE.inkKraft,
    rimText: "DOUBLE FACE • BOBINE & FILS •",
    specs: {
      width: "19 mm",
      length: "25 m",
      adhesion: "Permanente bilatérale (28 N/cm)",
      finish: "Film acrylique transparent ultra-fin",
    },
    description:
      "Fixe affiches, plinthes légères, maquettes et décors en disparaissant totalement sous l'objet. Zéro clou, zéro bulle, et un protecteur papier facile à pincer du bout des ongles.",
    ctaLabel: "DÉCOUVRIR",
    cards: [
      {
        id: "double-card-1",
        title: "POSE SANS PERÇAGE",
        caption: "Maintient cadres légers, miroirs acryliques et signalétique intérieure sur carrelage ou bois.",
        tiltDeg: -3,
        variant: "spec",
      },
      {
        id: "double-card-2",
        title: "FINITION INVISIBLE",
        caption: "Épaisseur 0,12 mm cristalline : aucune surépaisseur sous les tirages d'art.",
        tiltDeg: 3,
        variant: "tip",
      },
    ],
  },
  {
    id: "ruban-toile",
    name: "RUBAN TOILE",
    tabLabel: "Ruban Toile",
    subtitle: "LE COSTAUDE",
    category: "High-Tensile Repair",
    accentColor: PALETTE.accentCoral,
    coreColor: PALETTE.bgKraft,
    spotlightBg: "#8C1D35",
    spotlightInk: PALETTE.inkCream,
    badgeInk: PALETTE.inkKraft,
    rimText: "RUBAN TOILE • BOBINE & FILS •",
    specs: {
      width: "50 mm",
      length: "25 m",
      adhesion: "Extrême caoutchouc naturel (42 N/cm)",
      finish: "Toile tissée enduite hydrofuge",
    },
    description:
      "Le sauveur des coulisses, ateliers et chantiers imprévus. Sa trame coton-polyester se déchire proprement à la main en travers mais résiste à la traction, à l'humidité et aux frottements.",
    ctaLabel: "DÉCOUVRIR",
    cards: [
      {
        id: "toile-card-1",
        title: "RÉPARATION INSTANTANÉE",
        caption: "Colmate une bâche, gaine un câble de scène ou consolide un outil en trois secondes.",
        tiltDeg: -4,
        variant: "photo",
      },
      {
        id: "toile-card-2",
        title: "DÉCHIREMENT À LA MAIN",
        caption: "Trame croisée haute densité : pas besoin de ciseaux quand vous avez les mains prises.",
        tiltDeg: 3.5,
        variant: "tip",
      },
    ],
  },
] as const;

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: "La Famille", href: "#spotlight" },
  { label: "L'Atelier", href: "#atelier" },
  { label: "Actus", href: "#use-cases" },
  { label: "Contact", href: "#retailers" },
] as const;

export const MARQUEE = {
  text: "...PART EN VRILLE, IL FAUT QUE ÇA TIENNE...",
  speedPxPerSec: 34,
} as const;

export const DESK_COLLAGE = {
  id: "atelier",
  eyebrow: "DANS L'ATELIER BOBINE & FILS",
  heading: "CONÇUS POUR LES MAINS QUI FABRIQUENT.",
  stickyNote: {
    title: "À FAIRE",
    items: [
      "Emballer les tirages pour Lyon",
      "Masquer les plinthes de l'atelier",
      "Fixer l'enseigne en vitrine",
      "Réparer la housse du chariot",
    ],
  },
  receipt: {
    header: "ATELIER N°04 — LYON",
    lines: [
      { label: "ADHÉSIF COLIS 48MM", qty: "x02" },
      { label: "RUBAN PEINTRE WASHI", qty: "x04" },
      { label: "RUBAN TOILE TISSÉ", qty: "x01" },
    ],
    footer: "TENUE CERTIFIÉE 100%",
  },
  kraftBox: {
    label: "NOTE DE FABRICATION",
    specStamp: "76 MM • KRAFT",
    body: "Chez Bobine & Fils, chaque rouleau naît d'une obsession simple : offrir une adhérence franche au moment exact où tout menace de glisser. Papiers crêpés souples, colles sans solvant agressif et mandrins en carton recyclé composent une gamme fiable pour les artisans, scénographes et bricoleurs exigeants.",
  },
  lemonCard: {
    badge: "LOT N°18",
    title: "TESTS D'ADHÉRENCE EN CONDITIONS RÉELLES",
    caption: "Résistance vérifiée sur papier grain, métal laqué et carton brut.",
  },
  giftBox: {
    title: "COFFRET DÉCOUVERTE",
    caption: "Les 4 essentiels réunis",
  },
} as const;

export const USE_CASES = {
  id: "use-cases",
  eyebrow: "SUR LE TERRAIN",
  heading: "POUR TOUS LES PETITS RIENS DU QUOTIDIEN.",
  subheading:
    "Chaque surface a son caractère. Choisissez l'usage, explorez le geste et retrouvez immédiatement le ruban calibré pour tenir la distance.",
  ctaPrefix: "Voir le produit :",
  items: [
    {
      id: "creer",
      number: "01",
      title: "POUR CRÉER",
      skuId: "ruban-peintre",
      skuLabel: "Ruban Peintre",
      summary:
        "Tendez un papier aquarelle, tracez un à-plat géométrique au mur ou composez un décor d'exposition avec des arêtes franches et un retrait tout en douceur.",
      cardTitle: "MASQUAGE CHIRURGICAL",
      cardCaption: "Zéro bavure sur plâtre mat, bois verni ou carton plume.",
      accentColor: PALETTE.accentYellow,
    },
    {
      id: "reparer",
      number: "02",
      title: "POUR RÉPARER",
      skuId: "ruban-toile",
      skuLabel: "Ruban Toile",
      summary:
        "Consolez une reliure fatiguée, sécurisez un faisceau de câbles au sol ou renforcez une poignée de caisse à outils avec une toile tissée indéchirable en longueur.",
      cardTitle: "SAUVETAGE EXPRESS",
      cardCaption: "Se déchire net à la main, résiste à l'eau et à l'abrasion.",
      accentColor: PALETTE.accentCoral,
    },
    {
      id: "proteger",
      number: "03",
      title: "POUR PROTÉGER",
      skuId: "adhesif-colis",
      skuLabel: "Adhésif Colis",
      summary:
        "Verrouillez vos colis d'expédition, protégez les angles fragiles et gardez l'humidité hors des cartons stockés longtemps en cave ou en réserve.",
      cardTitle: "SCELLAGE HAUTE PRISE",
      cardCaption: "Adhérence instantanée sur kraft recyclé même par temps frais.",
      accentColor: PALETTE.accentLime,
    },
  ] as readonly UseCaseItem[],
} as const;

export const SPOTLIGHT_UI = {
  id: "spotlight",
  eyebrow: "LA FAMILLE COMPLÈTE",
  tablistAriaLabel: "Choisir un ruban de la gamme Bobine & Fils",
  specsTitle: "CARACTÉRISTIQUES TECHNIQUES",
  specLabels: {
    width: "Largeur",
    length: "Longueur",
    adhesion: "Adhérence",
    finish: "Support",
  },
  datasheetHeading: "Fiche d'atelier & usages recommandés",
  datasheetActionLabel: "Trouver en boutique",
  closeDetailsLabel: "RÉDUIRE",
  cardVariantLabels: {
    photo: "À L'ATELIER",
    spec: "TECHNIQUE",
    tip: "ASTUCE",
  },
} as const;

export const CLOSING_BANNER = {
  id: "retailers",
  eyebrow: "RÉSEAU D'ATELIERS & QUINCAILLERIES",
  headline: "ET QUE ÇA TIENNE !",
  copy: "Retrouvez nos quatre rouleaux emblématiques chez les papetiers indépendants, magasins de beaux-arts et quincailleries de quartier partout en France.",
  ctaLabel: "Où nous trouver",
  ctaCloseLabel: "Masquer les points de vente",
  visualBadge: "FABRICATION SOIGNÉE",
  visualTitle: "4 ROULEAUX, ZERO COMPROMIS",
  visualCaption: "Mandrin carton recyclé 76 mm • Colle haute tenue • Prêt pour l'atelier",
  stockists: [
    {
      id: "paris-marais",
      name: "Papeterie du Temple",
      city: "Paris 3e",
      address: "42 rue de Bretagne, 75003 Paris",
      specialty: "Gamme complète & éditions atelier",
    },
    {
      id: "lyon-croix-rousse",
      name: "Quincaillerie des Canuts",
      city: "Lyon 4e",
      address: "18 grande rue de la Croix-Rousse, 69004 Lyon",
      specialty: "Ruban Toile, Colis & outillage pro",
    },
    {
      id: "nantes-centre",
      name: "Maison Beaux-Arts Loire",
      city: "Nantes",
      address: "9 rue Crébillon, 44000 Nantes",
      specialty: "Ruban Peintre Washi & Double Face",
    },
    {
      id: "bordeaux-chartrons",
      name: "Comptoir des Chartrons",
      city: "Bordeaux",
      address: "74 rue Notre-Dame, 33000 Bordeaux",
      specialty: "Coffrets découverte & réassort pros",
    },
  ] as readonly StockistItem[],
} as const;

export const FOOTER = {
  id: "footer",
  wordmarkTop: "BOBINE & FILS",
  wordmarkBottom: "TENIR BON",
  tagline: "Maison d'adhésifs de caractère depuis 1984.",
  physicsHint: "Attrapez et lancez les rouleaux ci-dessous",
  physicsStageAriaLabel:
    "Aire interactive des quatre rouleaux Bobine & Fils — cliquez ou faites glisser un rouleau",
  columns: [
    {
      title: "Gamme",
      links: [
        { label: "Adhésif Colis", skuId: "adhesif-colis" },
        { label: "Ruban Peintre", skuId: "ruban-peintre" },
        { label: "Double Face", skuId: "double-face" },
        { label: "Ruban Toile", skuId: "ruban-toile" },
      ],
    },
    {
      title: "Points de vente",
      links: [
        { label: "Paris — Le Marais", href: "#retailers" },
        { label: "Lyon — Croix-Rousse", href: "#retailers" },
        { label: "Nantes — Centre", href: "#retailers" },
        { label: "Bordeaux — Chartrons", href: "#retailers" },
      ],
    },
    {
      title: "La Maison",
      links: [
        { label: "Notre atelier", href: "#atelier" },
        { label: "Nos usages", href: "#use-cases" },
        { label: "Savoir-faire", href: "#spotlight" },
        { label: "Engagements papier", href: "#atelier" },
      ],
    },
    {
      title: "Contact & Réseaux",
      links: [
        { label: "bonjour@bobine-et-fils.fr", href: "mailto:bonjour@bobine-et-fils.fr" },
        { label: "Revendeurs & Pro", href: "#retailers" },
        { label: "Instagram @bobineetfils", href: "#footer" },
        { label: "Journal d'atelier", href: "#use-cases" },
      ],
    },
  ] as readonly FooterColumn[],
  copyright: "© 2026 Bobine & Fils — Tous droits réservés.",
  legalLinks: [
    { label: "Mentions légales", href: "#footer" },
    { label: "Accessibilité", href: "#footer" },
  ],
} as const;

export const MOTION_TOGGLE_LABELS = {
  regionAria: "Préférences d'animation et de son",
  motionOn: "MOTION: ON",
  motionOff: "MOTION: OFF",
  motionAria: "Activer ou désactiver les animations",
  soundOn: "SOUND: ON",
  soundOff: "SOUND: OFF",
  soundAria: "Activer ou désactiver les effets sonores tactiles",
} as const;

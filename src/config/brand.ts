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
  tagline: "WE'RE HERE TO HOLD FAST",
  heroLine1Prefix: "WE'RE",
  heroBadgeText: "ALWAYS",
  heroLine1Suffix: "HERE TO",
  heroLine2: "HOLD FAST",
  valueProp:
    "Professional and creative adhesive tapes — engineered to craft, repair, and protect without letting go.",
  primaryCta: {
    label: "Explore the range",
    href: "#spotlight",
  },
  secondaryCta: {
    label: "Where to buy",
    href: "#retailers",
  },
  skipLinkLabel: "Skip to main content",
  navAriaLabel: "Main navigation",
  mobileMenuLabel: "MENU",
  mobileMenuCloseLabel: "CLOSE",
  mobileMenuAriaLabel: "Open navigation menu",
  mobileMenuCloseAriaLabel: "Close navigation menu",
} as const;

export const DEFAULT_SKU_ID: SkuId = "ruban-peintre";

export const SKUS: readonly SkuItem[] = [
  {
    id: "adhesif-colis",
    name: "PARCEL TAPE",
    tabLabel: "Parcel Tape",
    subtitle: "THE PACKER",
    category: "Packaging & Heavy Hold",
    accentColor: PALETTE.accentLime,
    coreColor: PALETTE.bgKraft,
    spotlightBg: "#1B5E3A",
    spotlightInk: PALETTE.inkCream,
    badgeInk: PALETTE.inkKraft,
    rimText: "PARCEL TAPE • BOBINE & FILS •",
    specs: {
      width: "48 mm",
      length: "66 m",
      adhesion: "High-tack grip (32 N/cm)",
      finish: "Low-noise reinforced polypropylene",
    },
    description:
      "Built for heavy cartons, tough moves, and shipments crossing the country without budging. Smooth silent unwind and instant bite on raw or recycled kraft.",
    ctaLabel: "DISCOVER",
    cards: [
      {
        id: "colis-card-1",
        title: "LONG-HAUL HOLD",
        caption: "Seals 120 standard boxes with zero edge lift or screechy unwind.",
        tiltDeg: -4,
        variant: "photo",
      },
      {
        id: "colis-card-2",
        title: "STUDIO TIP",
        caption: "Cross two strips in an H-pattern on box bottoms to double tear strength.",
        tiltDeg: 3.5,
        variant: "tip",
      },
    ],
  },
  {
    id: "ruban-peintre",
    name: "PAINTER'S TAPE",
    tabLabel: "Painter's Tape",
    subtitle: "THE CREATIVE",
    category: "Clean-Edge Masking & Craft",
    accentColor: PALETTE.accentYellow,
    coreColor: PALETTE.bgKraft,
    spotlightBg: PALETTE.bgOrange,
    spotlightInk: PALETTE.inkKraft,
    badgeInk: PALETTE.inkKraft,
    rimText: "PAINTER'S TAPE • BOBINE & FILS •",
    specs: {
      width: "38 mm",
      length: "50 m",
      adhesion: "Controlled low-tack (14 N/cm)",
      finish: "Japanese Washi crepe paper",
    },
    description:
      "Razor-sharp lines down to the millimeter on painted walls, wood, canvas, or watercolor paper. Blocks bleed without pulling base coats, even after 14 days.",
    ctaLabel: "DISCOVER",
    cards: [
      {
        id: "peintre-card-1",
        title: "RAZOR-CLEAN EDGES",
        caption: "Fine Washi fiber stops acrylic or oil paint from creeping underneath.",
        tiltDeg: -3.5,
        variant: "photo",
      },
      {
        id: "peintre-card-2",
        title: "TRACE-FREE PEEL",
        caption: "Pull back at 45° while the second coat sets for a surgical edge.",
        tiltDeg: 4,
        variant: "spec",
      },
    ],
  },
  {
    id: "double-face",
    name: "DOUBLE-SIDED",
    tabLabel: "Double-Sided",
    subtitle: "THE INVISIBLE",
    category: "Invisible Mounting",
    accentColor: PALETTE.accentCyan,
    coreColor: PALETTE.bgKraft,
    spotlightBg: PALETTE.accentCobalt,
    spotlightInk: PALETTE.inkCream,
    badgeInk: PALETTE.inkKraft,
    rimText: "DOUBLE-SIDED • BOBINE & FILS •",
    specs: {
      width: "19 mm",
      length: "25 m",
      adhesion: "Permanent dual-bond (28 N/cm)",
      finish: "Ultra-thin clear acrylic film",
    },
    description:
      "Mounts posters, light trim, scale models, and displays while vanishing completely underneath. No nails, no bubbles, and an easy-peel liner.",
    ctaLabel: "DISCOVER",
    cards: [
      {
        id: "double-card-1",
        title: "DRILL-FREE MOUNTING",
        caption: "Holds light frames, acrylic mirrors, and indoor signage on tile or wood.",
        tiltDeg: -3,
        variant: "spec",
      },
      {
        id: "double-card-2",
        title: "INVISIBLE FINISH",
        caption: "Crystal-clear 0.12 mm profile: zero bulk beneath fine-art prints.",
        tiltDeg: 3,
        variant: "tip",
      },
    ],
  },
  {
    id: "ruban-toile",
    name: "CLOTH GAFFER",
    tabLabel: "Cloth Gaffer",
    subtitle: "THE HEAVYWEIGHT",
    category: "High-Tensile Repair",
    accentColor: PALETTE.accentCoral,
    coreColor: PALETTE.bgKraft,
    spotlightBg: "#8C1D35",
    spotlightInk: PALETTE.inkCream,
    badgeInk: PALETTE.inkKraft,
    rimText: "CLOTH GAFFER • BOBINE & FILS •",
    specs: {
      width: "50 mm",
      length: "25 m",
      adhesion: "Extreme natural rubber (42 N/cm)",
      finish: "Water-resistant coated woven cloth",
    },
    description:
      "The backstage, workshop, and job-site lifesaver. Its cotton-poly weave tears cleanly by hand across the grain while resisting tension, moisture, and abrasion.",
    ctaLabel: "DISCOVER",
    cards: [
      {
        id: "toile-card-1",
        title: "INSTANT REPAIR",
        caption: "Patches a tarp, secures stage cables, or reinforces tool handles in three seconds.",
        tiltDeg: -4,
        variant: "photo",
      },
      {
        id: "toile-card-2",
        title: "HAND-TEARABLE",
        caption: "High-density cross weave: no scissors needed when your hands are full.",
        tiltDeg: 3.5,
        variant: "tip",
      },
    ],
  },
] as const;

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: "The Family", href: "#spotlight" },
  { label: "The Studio", href: "#atelier" },
  { label: "Field Notes", href: "#use-cases" },
  { label: "Contact", href: "#retailers" },
] as const;

export const MARQUEE = {
  text: "...GOING SIDEWAYS, MAKE SURE IT HOLDS...",
  speedPxPerSec: 34,
} as const;

export const DESK_COLLAGE = {
  id: "atelier",
  eyebrow: "INSIDE THE BOBINE & FILS STUDIO",
  heading: "CRAFTED FOR HANDS THAT MAKE.",
  stickyNote: {
    title: "TO DO",
    items: [
      "Pack art prints for Lyon",
      "Mask the studio baseboards",
      "Mount the storefront sign",
      "Patch the utility cart cover",
    ],
  },
  receipt: {
    header: "WORKSHOP NO. 04 — LYON",
    lines: [
      { label: "PARCEL TAPE 48MM", qty: "x02" },
      { label: "WASHI PAINTER'S TAPE", qty: "x04" },
      { label: "WOVEN CLOTH TAPE", qty: "x01" },
    ],
    footer: "100% CERTIFIED HOLD",
  },
  kraftBox: {
    label: "PRODUCTION NOTE",
    specStamp: "76 MM • KRAFT",
    body: "At Bobine & Fils, every roll starts with one simple obsession: delivering an honest grip the exact moment things threaten to slip. Supple crepe papers, low-solvent adhesives, and recycled cardboard cores make up a dependable lineup for makers, set builders, and demanding tinkerers.",
  },
  lemonCard: {
    badge: "BATCH NO. 18",
    title: "REAL-WORLD ADHESION TESTS",
    caption: "Verified hold on textured paper, lacquered steel, and raw cardboard.",
  },
  giftBox: {
    title: "DISCOVERY BOX",
    caption: "All 4 essentials together",
  },
} as const;

export const USE_CASES = {
  id: "use-cases",
  eyebrow: "IN THE FIELD",
  heading: "FOR ALL THE LITTLE FIXES OF EVERYDAY LIFE.",
  subheading:
    "Every surface has its quirks. Pick the job, explore the craft, and jump straight to the tape calibrated to go the distance.",
  ctaPrefix: "View product:",
  items: [
    {
      id: "creer",
      number: "01",
      title: "TO CREATE",
      skuId: "ruban-peintre",
      skuLabel: "Painter's Tape",
      summary:
        "Stretch watercolor paper, lay out crisp geometric wall murals, or build exhibition graphics with clean edges and gentle removal.",
      cardTitle: "SURGICAL MASKING",
      cardCaption: "Zero bleed on matte plaster, varnished wood, or foam core.",
      accentColor: PALETTE.accentYellow,
    },
    {
      id: "reparer",
      number: "02",
      title: "TO REPAIR",
      skuId: "ruban-toile",
      skuLabel: "Cloth Gaffer",
      summary:
        "Save a worn book spine, tape down floor cable runs, or reinforce a toolbox handle with woven cloth that won't snap lengthwise.",
      cardTitle: "EXPRESS RESCUE",
      cardCaption: "Tears clean by hand; resists water and heavy abrasion.",
      accentColor: PALETTE.accentCoral,
    },
    {
      id: "proteger",
      number: "03",
      title: "TO PROTECT",
      skuId: "adhesif-colis",
      skuLabel: "Parcel Tape",
      summary:
        "Lock down shipping cartons, shield vulnerable corners, and seal moisture out of long-term storage boxes in basements or stockrooms.",
      cardTitle: "HIGH-GRIP SEALING",
      cardCaption: "Instant tack on recycled kraft even in cool weather.",
      accentColor: PALETTE.accentLime,
    },
  ] as readonly UseCaseItem[],
} as const;

export const SPOTLIGHT_UI = {
  id: "spotlight",
  eyebrow: "THE FULL LINEUP",
  tablistAriaLabel: "Select a tape from the Bobine & Fils range",
  specsTitle: "TECHNICAL SPECS",
  specLabels: {
    width: "Width",
    length: "Length",
    adhesion: "Adhesion",
    finish: "Backing",
  },
  datasheetHeading: "Workshop sheet & recommended uses",
  datasheetActionLabel: "Find a stockist",
  closeDetailsLabel: "COLLAPSE",
  cardVariantLabels: {
    photo: "IN THE STUDIO",
    spec: "TECH SPEC",
    tip: "PRO TIP",
  },
} as const;

export const CLOSING_BANNER = {
  id: "retailers",
  eyebrow: "WORKSHOP & HARDWARE NETWORK",
  headline: "MAKE SURE IT STICKS!",
  copy: "Find our four signature rolls at independent stationers, fine-art suppliers, and neighborhood hardware shops across the country.",
  ctaLabel: "Where to buy",
  ctaCloseLabel: "Hide stockists",
  visualBadge: "CRAFTED WITH CARE",
  visualTitle: "4 ROLLS, ZERO COMPROMISE",
  visualCaption: "76 mm recycled cardboard core • High-tenacity adhesive • Workshop ready",
  stockists: [
    {
      id: "paris-marais",
      name: "Papeterie du Temple",
      city: "Paris 3rd",
      address: "42 rue de Bretagne, 75003 Paris",
      specialty: "Full range & studio editions",
    },
    {
      id: "lyon-croix-rousse",
      name: "Quincaillerie des Canuts",
      city: "Lyon 4th",
      address: "18 grande rue de la Croix-Rousse, 69004 Lyon",
      specialty: "Cloth Gaffer, Parcel & pro tools",
    },
    {
      id: "nantes-centre",
      name: "Maison Beaux-Arts Loire",
      city: "Nantes",
      address: "9 rue Crébillon, 44000 Nantes",
      specialty: "Washi Painter's & Double-Sided",
    },
    {
      id: "bordeaux-chartrons",
      name: "Comptoir des Chartrons",
      city: "Bordeaux",
      address: "74 rue Notre-Dame, 33000 Bordeaux",
      specialty: "Discovery boxes & pro restocks",
    },
  ] as readonly StockistItem[],
} as const;

export const FOOTER = {
  id: "footer",
  wordmarkTop: "BOBINE & FILS",
  wordmarkBottom: "HOLD FAST",
  tagline: "Character-driven adhesive makers since 1984.",
  physicsHint: "Grab and toss the rolls below",
  physicsStageAriaLabel:
    "Interactive playground of the four Bobine & Fils rolls — click or drag a roll",
  columns: [
    {
      title: "Range",
      links: [
        { label: "Parcel Tape", skuId: "adhesif-colis" },
        { label: "Painter's Tape", skuId: "ruban-peintre" },
        { label: "Double-Sided", skuId: "double-face" },
        { label: "Cloth Gaffer", skuId: "ruban-toile" },
      ],
    },
    {
      title: "Stockists",
      links: [
        { label: "Paris — Le Marais", href: "#retailers" },
        { label: "Lyon — Croix-Rousse", href: "#retailers" },
        { label: "Nantes — Center", href: "#retailers" },
        { label: "Bordeaux — Chartrons", href: "#retailers" },
      ],
    },
    {
      title: "The House",
      links: [
        { label: "Our studio", href: "#atelier" },
        { label: "Use cases", href: "#use-cases" },
        { label: "Craftsmanship", href: "#spotlight" },
        { label: "Paper commitments", href: "#atelier" },
      ],
    },
    {
      title: "Contact & Social",
      links: [
        { label: "hello@bobine-et-fils.com", href: "mailto:hello@bobine-et-fils.com" },
        { label: "Retailers & Trade", href: "#retailers" },
        { label: "Instagram @bobineetfils", href: "#footer" },
        { label: "Studio Journal", href: "#use-cases" },
      ],
    },
  ] as readonly FooterColumn[],
  copyright: "© 2026 Bobine & Fils — All rights reserved.",
  legalLinks: [
    { label: "Legal notice", href: "#footer" },
    { label: "Accessibility", href: "#footer" },
  ],
} as const;

export const MOTION_TOGGLE_LABELS = {
  regionAria: "Animation and sound preferences",
  motionOn: "MOTION: ON",
  motionOff: "MOTION: OFF",
  motionAria: "Toggle animations",
  soundOn: "SOUND: ON",
  soundOff: "SOUND: OFF",
  soundAria: "Toggle tactile sound effects",
} as const;

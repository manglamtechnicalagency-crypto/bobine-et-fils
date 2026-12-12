import type {
  EditorialImageAsset,
  FooterColumn,
  NavLinkItem,
  ReceiptLineItem,
  SkuId,
  SkuItem,
  SkuKey,
  StockistItem,
  TradeContactInfo,
  UseCaseItem,
} from "@/types/brand";

export const PALETTE = {
  bgPink: "#F58EC9",
  bgPlum: "#681856",
  bgPlumDeep: "#4A0F3D",
  bgOrange: "#F5731B",
  bgKraft: "#D4A373",
  inkKraft: "#24101E",
  inkCream: "#FFF7F0",
  stickyYellow: "#F6DF34",
  displayYellow: "#E8ED28",
  tapeTranslucent: "rgba(255, 249, 208, 0.74)",
  tapeCream: "#FFF9D0",
  accentLime: "#C9E928",
  accentYellow: "#F6D32A",
  accentCyan: "#48C2F4",
  accentCobalt: "#5A82F2",
  accentTangerine: "#F47829",
  stickerTangerine: "#F58220",
  accentCoral: "#F47829",
} as const;

export const PRELOADER_BANDS: readonly string[] = [
  "#F58EC9",
  "#F27B50",
  "#F5731B",
  "#F6B824",
  "#C9E928",
  "#48C2F4",
  "#681856",
] as const;

export const EDITORIAL_IMAGES = {
  deskLemonPrint: {
    src: "/images/desk-lemon-print.webp",
    alt: "Lemon botanical studio print pinned to a corkboard with yellow masking tape strips",
    width: 800,
    height: 1000,
  },
  deskStripedGiftbox: {
    src: "/images/desk-striped-giftbox.webp",
    alt: "Striped studio discovery giftbox sealed with kraft and colored Bobine & Fils rolls",
    width: 900,
    height: 900,
  },
  spotlightCraftLeft: {
    src: "/images/spotlight-craft-left.webp",
    alt: "Maker masking crisp geometric lines on textured studio paper with Painter's Tape",
    width: 800,
    height: 1000,
  },
  spotlightCraftRight: {
    src: "/images/spotlight-craft-right.webp",
    alt: "Workshop tabletop with fresh paint swatches, brushes, and wound cardboard tape cores",
    width: 800,
    height: 1000,
  },
  usecaseCreate: {
    src: "/images/usecase-create.webp",
    alt: "Artist stretching heavy watercolor paper onto a wooden board with clean-edge tape",
    width: 960,
    height: 720,
  },
  usecaseRepair: {
    src: "/images/usecase-repair.webp",
    alt: "Hands tearing woven cloth gaffer tape to reinforce a workshop cable and canvas cover",
    width: 960,
    height: 720,
  },
  usecaseProtect: {
    src: "/images/usecase-protect.webp",
    alt: "Kraft shipping cartons sealed securely in an H-pattern with 48 mm parcel tape",
    width: 960,
    height: 720,
  },
  usecaseMount: {
    src: "/images/usecase-mount.webp",
    alt: "Framed studio print mounted flush to a gallery wall using invisible double-sided film",
    width: 960,
    height: 720,
  },
  closingRainbowPortrait: {
    src: "/images/closing-rainbow-portrait.webp",
    alt: "Studio portrait holding a stacked rainbow tower of all five Bobine & Fils rolls",
    width: 800,
    height: 1000,
  },
} as const satisfies Record<string, EditorialImageAsset>;

export const BRAND = {
  name: "BOBINE & FILS",
  tagline: "WE'RE HERE TO HOLD FAST",
  heroLine1: "WE'RE HERE TO",
  heroLine1Prefix: "WE'RE",
  heroBadgeText: "HERE",
  heroLine1Suffix: "TO",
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

export const SKU_RECORD: Record<SkuKey, SkuItem> = {
  parcel: {
    id: "adhesif-colis",
    name: "PARCEL TAPE",
    tabLabel: "Parcel Tape",
    subtitle: "THE PACKER",
    category: "Packaging & Heavy Hold",
    accentColor: PALETTE.accentLime,
    coreColor: PALETTE.bgKraft,
    coreSpec: "48MM • 50M",
    spotlightBg: "#1B5E3A",
    spotlightInk: PALETTE.inkCream,
    badgeInk: PALETTE.inkKraft,
    rimText: "PARCEL TAPE • ADHÉSIF COLIS • BOBINE & FILS •",
    specs: {
      width: "48 mm",
      length: "50 m",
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
  painter: {
    id: "ruban-peintre",
    name: "PAINTER'S TAPE",
    tabLabel: "Painter's Tape",
    subtitle: "THE CREATIVE",
    category: "Clean-Edge Masking & Craft",
    accentColor: PALETTE.accentYellow,
    coreColor: PALETTE.bgKraft,
    coreSpec: "38MM • WASHI",
    spotlightBg: PALETTE.bgOrange,
    spotlightInk: PALETTE.inkKraft,
    displayColor: PALETTE.displayYellow,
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
  doubleSided: {
    id: "double-face",
    name: "DOUBLE-SIDED",
    tabLabel: "Double-Sided",
    subtitle: "THE INVISIBLE",
    category: "Invisible Mounting",
    accentColor: PALETTE.accentCyan,
    coreColor: PALETTE.bgKraft,
    coreSpec: "25MM • 25M",
    spotlightBg: "#2146B5",
    spotlightInk: PALETTE.inkCream,
    badgeInk: PALETTE.inkKraft,
    rimText: "DOUBLE-SIDED • BOBINE & FILS •",
    specs: {
      width: "25 mm",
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
  gaffer: {
    id: "ruban-toile",
    name: "CLOTH GAFFER",
    tabLabel: "Cloth Gaffer",
    subtitle: "THE HEAVYWEIGHT",
    category: "High-Tensile Repair",
    accentColor: PALETTE.accentCobalt,
    coreColor: PALETTE.bgKraft,
    coreSpec: "50MM • CLOTH",
    spotlightBg: "#273A8C",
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
  desk: {
    id: "ruban-bureau",
    name: "DESK TAPE",
    tabLabel: "Desk Tape",
    subtitle: "THE EVERYDAY",
    category: "Studio & Desk Essential",
    accentColor: PALETTE.accentTangerine,
    coreColor: PALETTE.bgKraft,
    coreSpec: "19MM • 33M",
    spotlightBg: PALETTE.bgPlum,
    spotlightInk: PALETTE.inkCream,
    displayColor: PALETTE.displayYellow,
    badgeInk: PALETTE.inkKraft,
    rimText: "DESK TAPE • BOBINE & FILS •",
    specs: {
      width: "19 mm",
      length: "33 m",
      adhesion: "Crisp instant tack (22 N/cm)",
      finish: "Matte writable cellulose film",
    },
    description:
      "Crystal-matte everyday film engineered for layout mockups, archival notes, and gift wrapping. Unwinds smoothly and disappears on paper without yellowing.",
    ctaLabel: "DISCOVER",
    cards: [
      {
        id: "bureau-card-1",
        title: "MATTE & WRITABLE",
        caption: "Vanishes on cotton bond and takes ink or pencil markings cleanly.",
        tiltDeg: -3.5,
        variant: "photo",
      },
      {
        id: "bureau-card-2",
        title: "CLEAN TEAR",
        caption: "Pairs with weighted desktop dispensers for rapid studio prep.",
        tiltDeg: 3.5,
        variant: "tip",
      },
    ],
  },
};

export const SKUS: readonly SkuItem[] = [
  SKU_RECORD.parcel,
  SKU_RECORD.painter,
  SKU_RECORD.doubleSided,
  SKU_RECORD.gaffer,
  SKU_RECORD.desk,
] as const;

export const FOOTER_PHYSICS_SKUS = [
  SKU_RECORD.gaffer,
  SKU_RECORD.doubleSided,
  SKU_RECORD.desk,
  SKU_RECORD.painter,
] as const;

export const STOCKISTS: readonly StockistItem[] = [
  {
    id: "paris-marais",
    city: "Paris",
    district: "Le Marais",
    shopName: "Papeterie du Temple",
    name: "Papeterie du Temple",
    address: "42 rue de Bretagne, 75003 Paris",
    hours: "Tue–Sat 10:00–19:00",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=42+rue+de+Bretagne+75003+Paris",
    skusCarried: ["parcel", "painter", "doubleSided", "gaffer", "desk"],
    availableSkus: ["parcel", "painter", "doubleSided", "gaffer", "desk"],
    specialty: "Full range & studio editions",
  },
  {
    id: "lyon-croix-rousse",
    city: "Lyon",
    district: "Croix-Rousse",
    shopName: "Quincaillerie des Canuts",
    name: "Quincaillerie des Canuts",
    address: "18 grande rue de la Croix-Rousse, 69004 Lyon",
    hours: "Mon–Sat 09:00–18:30",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=18+grande+rue+de+la+Croix-Rousse+69004+Lyon",
    skusCarried: ["parcel", "gaffer"],
    availableSkus: ["parcel", "gaffer"],
    specialty: "Cloth Gaffer, Parcel & pro tools",
  },
  {
    id: "nantes-centre",
    city: "Nantes",
    district: "Center",
    shopName: "Maison Beaux-Arts Loire",
    name: "Maison Beaux-Arts Loire",
    address: "9 rue Crébillon, 44000 Nantes",
    hours: "Tue–Sat 10:00–18:30",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=9+rue+Crebillon+44000+Nantes",
    skusCarried: ["painter", "doubleSided", "desk"],
    availableSkus: ["painter", "doubleSided", "desk"],
    specialty: "Painter's Tape, Double-Sided & Desk Tape",
  },
  {
    id: "bordeaux-chartrons",
    city: "Bordeaux",
    district: "Chartrons",
    shopName: "Comptoir des Chartrons",
    name: "Comptoir des Chartrons",
    address: "74 rue Notre-Dame, 33000 Bordeaux",
    hours: "Tue–Sat 09:30–18:30",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=74+rue+Notre-Dame+33000+Bordeaux",
    skusCarried: ["parcel", "painter", "doubleSided", "gaffer", "desk"],
    availableSkus: ["parcel", "painter", "doubleSided", "gaffer", "desk"],
    specialty: "Discovery boxes & pro restocks",
  },
] as const;

export const tradeEmail = "hello@bobine-et-fils.com" as const;

export const TRADE_CONTACT: TradeContactInfo = {
  email: tradeEmail,
  tradeEmail,
  subject: "Wholesale & Stockist Inquiry — Bobine & Fils",
  ctaLabel: "Stock Bobine & Fils (Trade Inquiries)",
  heading: "Flagship Stockists (France) & Trade Orders",
  description:
    "Independent stationers, hardware shops, fine-art suppliers, and cultural venues: open a trade account or request wholesale carton pricing directly from our Lyon studio.",
};

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: "The Family", href: "#spotlight" },
  { label: "The Studio", href: "#studio" },
  { label: "Use Cases", href: "#use-cases" },
  { label: "Contact", href: "#retailers" },
] as const;

export const MARQUEE = {
  text: "...WHEN EVERYTHING SLIPS, MAKE SURE IT HOLDS...",
  speedPxPerSec: 34,
} as const;

export const DESK_COLLAGE = {
  id: "studio",
  eyebrow: "INSIDE THE BOBINE & FILS STUDIO",
  heading: "CRAFTED FOR HANDS THAT MAKE.",
  stickyNote: {
    title: "TO DO",
    items: [
      "Pack art prints for Lyon",
      "Mask the studio gallery walls",
      "Mount the storefront sign",
      "Patch the utility cart cover",
    ],
  },
  receipt: {
    header: "WORKSHOP NO. 04 — LYON",
    lines: [
      { label: SKU_RECORD.parcel.tabLabel, spec: "48 mm", qty: "x02" },
      { label: SKU_RECORD.painter.tabLabel, spec: "38 mm", qty: "x04" },
      { label: SKU_RECORD.gaffer.tabLabel, spec: "50 mm", qty: "x01" },
    ] as readonly ReceiptLineItem[],
    footer: "100% CERTIFIED HOLD",
  },
  kraftBox: {
    label: "PRODUCTION NOTE",
    specStamp: "76 MM • KRAFT",
    body: "At Bobine & Fils, every roll starts with one simple obsession: delivering an honest grip the exact moment things threaten to slip. Supple crepe papers, low-solvent adhesives, and recycled cardboard cores make up a dependable lineup for makers, set builders, and demanding craftspeople.",
  },
  lemonCard: {
    badge: "BATCH NO. 18",
    title: "REAL-WORLD ADHESION TESTS",
    caption: "Verified hold on textured paper, lacquered steel, and raw cardboard.",
  },
  giftBox: {
    title: "DISCOVERY BOX",
    caption: "All 5 essentials together",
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
      skuLabel: SKU_RECORD.painter.tabLabel,
      summary:
        "Stretch watercolor paper, lay out crisp geometric wall murals, or build exhibition graphics with clean edges and gentle removal.",
      cardTitle: "SURGICAL MASKING",
      cardCaption: "Zero bleed on matte plaster, varnished wood, or foam core.",
      accentColor: PALETTE.accentYellow,
      image: EDITORIAL_IMAGES.usecaseCreate,
    },
    {
      id: "reparer",
      number: "02",
      title: "TO REPAIR",
      skuId: "ruban-toile",
      skuLabel: SKU_RECORD.gaffer.tabLabel,
      summary:
        "Save a worn book spine, tape down floor cable runs, or reinforce a toolbox handle with woven cloth that won't snap lengthwise.",
      cardTitle: "EXPRESS RESCUE",
      cardCaption: "Tears clean by hand; resists water and heavy abrasion.",
      accentColor: PALETTE.accentCobalt,
      image: EDITORIAL_IMAGES.usecaseRepair,
    },
    {
      id: "proteger",
      number: "03",
      title: "TO PROTECT",
      skuId: "adhesif-colis",
      skuLabel: SKU_RECORD.parcel.tabLabel,
      summary:
        "Lock down shipping cartons, shield vulnerable corners, and seal moisture out of long-term storage boxes in basements or stockrooms.",
      cardTitle: "HIGH-GRIP SEALING",
      cardCaption: "Instant tack on recycled kraft even in cool weather.",
      accentColor: PALETTE.accentLime,
      image: EDITORIAL_IMAGES.usecaseProtect,
    },
    {
      id: "monter",
      number: "04",
      title: "TO MOUNT",
      skuId: "double-face",
      skuLabel: SKU_RECORD.doubleSided.tabLabel,
      summary:
        "Fix storefront signage, lightweight acrylic frames, and gallery labels cleanly without drilling or visible brackets.",
      cardTitle: "INVISIBLE MOUNTING",
      cardCaption: "Zero-bulk dual-tack film for wood, tile, and smooth metal.",
      accentColor: PALETTE.accentCyan,
      image: EDITORIAL_IMAGES.usecaseMount,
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
  lifestyleImages: [
    EDITORIAL_IMAGES.spotlightCraftLeft,
    EDITORIAL_IMAGES.spotlightCraftRight,
  ] as [EditorialImageAsset, EditorialImageAsset],
} as const;

export const CLOSING_BANNER = {
  id: "retailers",
  eyebrow: "FLAGSHIP STOCKISTS (FRANCE) & TRADE ORDERS",
  headline: "MAKE SURE IT STICKS!",
  copy: "Explore our Flagship Stockists (France) & Trade Orders network — independent stationers, fine-art suppliers, and neighborhood hardware shops carrying our five signature rolls.",
  ctaLabel: "Where to buy",
  ctaCloseLabel: "Hide stockists",
  visualBadge: "CRAFTED WITH CARE",
  visualTitle: "5 ROLLS, ZERO COMPROMISE",
  visualCaption: "76 mm recycled cardboard core • High-tenacity adhesive • Workshop ready",
  stockists: STOCKISTS,
} as const;

export const FOOTER = {
  id: "footer",
  wordmarkTop: "BOBINE & FILS",
  wordmarkBottom: "HOLD FAST",
  tagline: "Character-driven adhesive makers since 1984.",
  physicsHint: "Grab and toss the rolls below",
  physicsStageAriaLabel:
    "Interactive playground of the Bobine & Fils rolls — click or drag a roll",
  columns: [
    {
      title: "Range",
      links: [
        { label: SKU_RECORD.parcel.tabLabel, skuId: SKU_RECORD.parcel.id },
        { label: SKU_RECORD.painter.tabLabel, skuId: SKU_RECORD.painter.id },
        { label: SKU_RECORD.doubleSided.tabLabel, skuId: SKU_RECORD.doubleSided.id },
        { label: SKU_RECORD.gaffer.tabLabel, skuId: SKU_RECORD.gaffer.id },
        { label: SKU_RECORD.desk.tabLabel, skuId: SKU_RECORD.desk.id },
      ],
    },
    {
      title: "Stockists",
      links: [
        { label: "Paris — Le Marais", stockistCity: "Paris" },
        { label: "Lyon — Croix-Rousse", stockistCity: "Lyon" },
        { label: "Nantes — Center", stockistCity: "Nantes" },
        { label: "Bordeaux — Chartrons", stockistCity: "Bordeaux" },
      ],
    },
    {
      title: "The House",
      links: [
        { label: "The Studio", href: "#studio" },
        { label: "Product Lineup", href: "#spotlight" },
        { label: "Use Cases", href: "#use-cases" },
        { label: "Where to Buy", action: "stockists" },
      ],
    },
    {
      title: "Contact & Social",
      links: [
        { label: "hello@bobine-et-fils.com", href: "mailto:hello@bobine-et-fils.com" },
        { label: "Retailers & Trade", action: "trade" },
        {
          label: "Instagram @bobineetfils",
          href: "https://instagram.com/bobineetfils",
          external: true,
        },
      ],
    },
  ] as readonly FooterColumn[],
  copyright: "© 2026 Bobine & Fils — All rights reserved.",
  legalLinks: [
    { label: "Legal notice", href: "/legal" },
    { label: "Accessibility", href: "/accessibility" },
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

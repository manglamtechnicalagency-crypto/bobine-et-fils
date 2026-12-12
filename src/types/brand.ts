export type SkuId = "adhesif-colis" | "ruban-peintre" | "double-face" | "ruban-toile";
export type UseCaseId = "creer" | "reparer" | "proteger";
export type TactileSoundKind = "tap" | "peel" | "snap" | "pop";

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SkuCardData {
  id: string;
  title: string;
  caption: string;
  tiltDeg: number;
  variant: "photo" | "spec" | "tip";
}

export interface SkuItem {
  id: SkuId;
  name: string;           // e.g. "RUBAN PEINTRE"
  tabLabel: string;       // e.g. "Ruban Peintre"
  subtitle: string;       // e.g. "LE CRÉATIF"
  category: string;       // e.g. "Clean-Edge Masking & Craft"
  accentColor: string;    // Tape rim color
  coreColor: string;      // Cardboard core color (#C69C6D)
  spotlightBg: string;    // Dynamic Spotlight section background
  spotlightInk: string;   // WCAG AA >= 4.5:1 text color on spotlightBg
  badgeInk: string;       // WCAG AA >= 4.5:1 text color on accentColor
  rimText: string;        // Text printed around 3D / SVG tape rim
  specs: {
    width: string;
    length: string;
    adhesion: string;
    finish: string;
  };
  description: string;
  ctaLabel: string;
  cards: [SkuCardData, SkuCardData];
}

export interface UseCaseItem {
  id: UseCaseId;
  number: string;         // "01" | "02" | "03"
  title: string;          // "POUR CRÉER" | "POUR RÉPARER" | "POUR PROTÉGER"
  skuId: SkuId;
  skuLabel: string;
  summary: string;
  cardTitle: string;
  cardCaption: string;
  accentColor: string;
}

export interface FooterColumn {
  title: string;
  links: Array<{
    label: string;
    href?: string;
    skuId?: SkuId;
  }>;
}

export interface StockistItem {
  id: string;
  name: string;
  city: string;
  address: string;
  specialty: string;
}

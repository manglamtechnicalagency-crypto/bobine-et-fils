export type SkuId =
  | "adhesif-colis"
  | "ruban-peintre"
  | "double-face"
  | "ruban-toile"
  | "ruban-bureau";
export type SkuKey = "parcel" | "painter" | "doubleSided" | "gaffer" | "desk";
export type UseCaseId = "creer" | "reparer" | "proteger" | "monter";
export type StockistCity = "All" | "Paris" | "Lyon" | "Nantes" | "Bordeaux";
export type StockistCityName = Exclude<StockistCity, "All">;
export type TactileSoundKind = "tap" | "peel" | "snap" | "pop";
export type FooterLinkAction = "stockists" | "trade";

export interface EditorialImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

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
  name: string;           // e.g. "PAINTER'S TAPE"
  tabLabel: string;       // e.g. "Painter's Tape"
  subtitle: string;       // e.g. "THE CREATIVE"
  category: string;       // e.g. "Clean-Edge Masking & Craft"
  accentColor: string;    // Tape rim color
  coreColor: string;      // Cardboard core color (#D4A373)
  coreSpec: string;       // Wound-roll core & spec stamp (e.g. "48MM • 66M")
  spotlightBg: string;    // Dynamic Spotlight section background
  spotlightInk: string;   // WCAG AA >= 4.5:1 text color on spotlightBg
  displayColor?: string;  // Optional large display title color in Spotlight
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
  number: string;         // "01" | "02" | "03" | "04"
  title: string;          // "TO CREATE" | "TO REPAIR" | "TO PROTECT" | "TO MOUNT"
  skuId: SkuId;
  skuLabel: string;
  summary: string;
  cardTitle: string;
  cardCaption: string;
  accentColor: string;
  image: EditorialImageAsset;
}

export interface ReceiptLineItem {
  label: string;
  spec: string;
  qty: string;
}

export interface FooterLinkItem {
  label: string;
  href?: string;
  skuId?: SkuId;
  stockistCity?: StockistCityName;
  action?: FooterLinkAction;
  external?: boolean;
}

export interface FooterColumn {
  title: string;
  links: readonly FooterLinkItem[];
}

export interface StockistItem {
  id: string;
  city: StockistCityName;
  district: string;
  shopName: string;
  name: string;
  address: string;
  hours: string;
  mapsUrl: string;
  skusCarried: readonly SkuKey[];
  availableSkus: readonly SkuKey[];
  specialty: string;
}

export interface TradeContactInfo {
  email: string;
  tradeEmail: string;
  subject: string;
  ctaLabel: string;
  heading: string;
  description: string;
}

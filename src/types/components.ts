import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ComponentType,
  ReactNode,
  Ref,
  RefObject,
} from "react";
import type {
  NavLinkItem,
  SkuId,
  SkuItem,
  StockistCity,
  TactileSoundKind,
} from "./brand";

export interface PreloaderCurtainProps {
  onComplete?: () => void;
}

export interface HeroTapeSceneProps {
  scrollTargetRef?: RefObject<HTMLElement | null>;
  activeSku?: SkuItem;
  className?: string;
}

export interface TextUnfoldProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export interface CurvedMarqueeProps {
  text?: string;
  speedPxPerSec?: number;
  className?: string;
}

export interface FooterPhysicsStageProps {
  skus?: readonly SkuItem[];
  onSelectSku?: (skuId: SkuId) => void;
  className?: string;
}

export interface HeroTapeFallbackProps {
  activeSku?: SkuItem;
  className?: string;
}

export interface FooterPhysicsFallbackProps {
  skus?: readonly SkuItem[];
  onSelectSku?: (skuId: SkuId) => void;
  className?: string;
}

export interface HeroSectionProps {
  sectionRef?: RefObject<HTMLElement | null>;
  tapeSceneSlot?: ReactNode;
}

export interface DeskCollageSectionProps {
  RevealWrapper?: ComponentType<TextUnfoldProps>;
  marqueeSlot?: ReactNode;
}

export interface SpotlightSectionProps {
  activeSkuId: SkuId;
  onSelectSku: (skuId: SkuId) => void;
}

export interface UseCaseSectionProps {
  onSelectSku: (skuId: SkuId) => void;
}

export interface FooterSectionProps {
  onSelectSku: (skuId: SkuId) => void;
  physicsSlot?: ReactNode;
}

export interface CurveDividerProps {
  topColor: string;
  bottomColor: string;
  variant?: "hill" | "valley" | "wave";
  flip?: boolean;
  className?: string;
}

export interface NavbarProps {
  links?: readonly NavLinkItem[];
}

export interface StockistDrawerProviderProps {
  children: ReactNode;
}

export type BrandStickerLogoSize = "xs" | "sm" | "md" | "lg";

export interface BrandStickerLogoProps {
  size?: BrandStickerLogoSize;
  decorative?: boolean;
  className?: string;
}

export interface MaskingTapeStripProps {
  rotationDeg?: number;
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export type TornStickerSerration = "sides" | "bottom";
export type TornStickerSize = "sm" | "md" | "lg";

export type TactileButtonVariant =
  | "yellow"
  | "plum"
  | "cream"
  | "lime"
  | "coral"
  | "torn-sticker";
export type TactileButtonSize = "sm" | "md" | "lg";

export interface SharedTactileButtonProps {
  children: ReactNode;
  variant?: TactileButtonVariant;
  size?: TactileButtonSize;
  serration?: TornStickerSerration;
  tiltDeg?: number;
  soundKind?: TactileSoundKind;
  className?: string;
}

export type TactileAsButtonProps = SharedTactileButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedTactileButtonProps> & {
    href?: undefined;
    buttonRef?: Ref<HTMLButtonElement>;
  };

export type TactileAsAnchorProps = SharedTactileButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof SharedTactileButtonProps> & {
    href: string;
    anchorRef?: Ref<HTMLAnchorElement>;
  };

export type TactileButtonProps = TactileAsButtonProps | TactileAsAnchorProps;

export type StickerBadgeVariant = "pill" | "logo";
export type StickerBadgeSize = "xs" | "sm" | "md" | "lg";

export interface StickerBadgeProps {
  children?: ReactNode;
  variant?: StickerBadgeVariant;
  size?: StickerBadgeSize;
  decorative?: boolean;
  bgColor?: string;
  textColor?: string;
  tiltDeg?: number;
  showTapeCorners?: boolean;
  "aria-hidden"?: boolean | "true" | "false";
  className?: string;
}

export type SkuRollSize = "sm" | "md" | "lg" | "hero" | number;

export interface SkuRollGraphicProps {
  sku: SkuItem;
  size?: SkuRollSize;
  backdropTone?: string;
  decorative?: boolean;
  className?: string;
}

export interface StockistDrawerProps {
  isOpen?: boolean;
  initialCity?: StockistCity;
  onClose?: () => void;
}

export interface SharedTornStickerProps {
  children: ReactNode;
  serration?: TornStickerSerration;
  tiltDeg?: number;
  soundKind?: TactileSoundKind;
  size?: TornStickerSize;
  className?: string;
}

export type TornStickerAsButtonProps = SharedTornStickerProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedTornStickerProps> & {
    href?: undefined;
    buttonRef?: Ref<HTMLButtonElement>;
  };

export type TornStickerAsAnchorProps = SharedTornStickerProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof SharedTornStickerProps> & {
    href: string;
    anchorRef?: Ref<HTMLAnchorElement>;
  };

export type TornStickerButtonProps =
  | TornStickerAsButtonProps
  | TornStickerAsAnchorProps;

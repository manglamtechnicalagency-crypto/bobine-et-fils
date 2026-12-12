import type { ComponentType, ReactNode, RefObject } from "react";
import type { NavLinkItem, SkuId, SkuItem } from "./brand";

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

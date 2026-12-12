import type { SkuItem } from "@/types/brand";
import {
  TapeRollGraphic,
  type TapeRollSize,
} from "@/components/ui/TapeRollGraphic";

export interface SkuRollGraphicProps {
  sku: SkuItem;
  size?: TapeRollSize;
  decorative?: boolean;
  className?: string;
}

export function SkuRollGraphic({
  sku,
  size = 180,
  className = "",
}: SkuRollGraphicProps) {
  return <TapeRollGraphic sku={sku} size={size} className={className} />;
}

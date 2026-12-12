import { useId } from "react";
import { PALETTE } from "@/config/brand";
import type { SkuItem } from "@/types/brand";

export interface SkuRollGraphicProps {
  sku: SkuItem;
  size?: number;
  decorative?: boolean;
  className?: string;
}

export function SkuRollGraphic({
  sku,
  size = 180,
  decorative = true,
  className = "",
}: SkuRollGraphicProps) {
  const uid = useId().replace(/:/g, "");
  const rimPathId = `sku-rim-path-${sku.id}-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      aria-hidden={decorative ? "true" : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : `${sku.tabLabel} — ${sku.subtitle}`}
      className={`block shrink-0 select-none ${className}`}
    >
      <defs>
        <path
          id={rimPathId}
          d="M 100, 100 m -74, 0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0"
        />
      </defs>

      {/* Subtle offset contact shadow */}
      <circle cx="104" cy="106" r="88" fill={PALETTE.inkKraft} opacity="0.22" />

      {/* Outer adhesive rim */}
      <circle
        cx="100"
        cy="100"
        r="88"
        fill={sku.accentColor}
        stroke={PALETTE.inkKraft}
        strokeWidth="3"
      />

      {/* Fine adhesive roll layers */}
      <circle
        cx="100"
        cy="100"
        r="82"
        fill="none"
        stroke={PALETTE.inkKraft}
        strokeWidth="0.8"
        strokeOpacity="0.25"
      />
      <circle
        cx="100"
        cy="100"
        r="66"
        fill="none"
        stroke={PALETTE.inkKraft}
        strokeWidth="0.8"
        strokeOpacity="0.22"
      />

      {/* Rim printed typography */}
      <text
        fill={sku.badgeInk}
        fontSize="10.5"
        fontWeight="800"
        letterSpacing="1.6"
        style={{ fontFamily: "var(--font-body), sans-serif" }}
      >
        <textPath href={`#${rimPathId}`} startOffset="4%">
          {`${sku.rimText} ${sku.rimText}`}
        </textPath>
      </text>

      {/* Cardboard core ring */}
      <circle
        cx="100"
        cy="100"
        r="54"
        fill={sku.coreColor}
        stroke={PALETTE.inkKraft}
        strokeWidth="2.5"
      />
      <circle
        cx="100"
        cy="100"
        r="47"
        fill="none"
        stroke={PALETTE.inkKraft}
        strokeWidth="0.9"
        strokeOpacity="0.3"
        strokeDasharray="6 4"
      />

      {/* Inner hollow cutout */}
      <circle
        cx="100"
        cy="100"
        r="38"
        fill={PALETTE.inkCream}
        stroke={PALETTE.inkKraft}
        strokeWidth="2.5"
      />

      {/* Subtle inner cardboard wall depth */}
      <path
        d="M 65 92 A 38 38 0 0 1 135 92 A 38 30 0 0 0 65 92 Z"
        fill={sku.coreColor}
        opacity="0.4"
      />
    </svg>
  );
}

import { useId } from "react";
import { DEFAULT_SKU_ID, PALETTE, SKUS } from "@/config/brand";
import type { HeroTapeFallbackProps } from "@/types/components";

export function HeroTapeFallback({
  activeSku,
  className = "",
}: HeroTapeFallbackProps) {
  const uid = useId().replace(/:/g, "");
  const rimPathId = `hero-fallback-rim-${uid}`;
  const sku =
    activeSku ?? SKUS.find((item) => item.id === DEFAULT_SKU_ID) ?? SKUS[1];

  return (
    <div
      aria-hidden="true"
      className={`aspect-square w-full max-w-[360px] mx-auto flex items-center justify-center select-none ${className}`}
    >
      <svg
        viewBox="0 0 360 360"
        aria-hidden="true"
        focusable="false"
        className="w-full h-full drop-shadow-[6px_10px_0_rgba(36,22,18,0.28)]"
      >
        <defs>
          <path
            id={rimPathId}
            d="M 180, 174 m -104, 0 a 104,104 0 1,1 208,0 a 104,104 0 1,1 -208,0"
          />
        </defs>

        {/* Unspooling translucent masking-tape ribbon tail */}
        <path
          d="M 272 224 L 336 286 L 308 328 L 222 266 Z"
          fill={PALETTE.tapeCream}
          fillOpacity="0.88"
          stroke={PALETTE.inkKraft}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <line
          x1="322"
          y1="274"
          x2="296"
          y2="318"
          stroke={PALETTE.inkKraft}
          strokeOpacity="0.28"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />

        {/* Lower extruded tape cylinder depth for tactile 3D look */}
        <ellipse
          cx="180"
          cy="196"
          rx="124"
          ry="118"
          fill={sku.accentColor}
          stroke={PALETTE.inkKraft}
          strokeWidth="3"
        />
        <ellipse
          cx="180"
          cy="196"
          rx="124"
          ry="118"
          fill={PALETTE.inkKraft}
          fillOpacity="0.12"
        />

        {/* Top tape face */}
        <circle
          cx="180"
          cy="174"
          r="124"
          fill={sku.accentColor}
          stroke={PALETTE.inkKraft}
          strokeWidth="3"
        />

        {/* Subtle tape winding concentric grooves */}
        <circle
          cx="180"
          cy="174"
          r="116"
          fill="none"
          stroke={PALETTE.inkKraft}
          strokeWidth="1"
          strokeOpacity="0.22"
        />
        <circle
          cx="180"
          cy="174"
          r="92"
          fill="none"
          stroke={PALETTE.inkKraft}
          strokeWidth="1"
          strokeOpacity="0.2"
        />

        {/* Rim brand lettering */}
        <text
          fill={sku.badgeInk}
          fontSize="12.5"
          fontWeight="800"
          letterSpacing="2"
          style={{ fontFamily: "var(--font-body), sans-serif" }}
        >
          <textPath href={`#${rimPathId}`} startOffset="2%">
            {`${sku.rimText} ${sku.rimText} ${sku.rimText}`}
          </textPath>
        </text>

        {/* Cardboard core */}
        <circle
          cx="180"
          cy="174"
          r="76"
          fill={sku.coreColor}
          stroke={PALETTE.inkKraft}
          strokeWidth="3"
        />
        <circle
          cx="180"
          cy="174"
          r="66"
          fill="none"
          stroke={PALETTE.inkKraft}
          strokeWidth="1"
          strokeOpacity="0.3"
          strokeDasharray="8 5"
        />

        {/* Hollow center cutout showing pink/plum backdrop tone */}
        <circle
          cx="180"
          cy="174"
          r="54"
          fill={PALETTE.bgPink}
          stroke={PALETTE.inkKraft}
          strokeWidth="3"
        />
        <path
          d="M 131 154 A 54 54 0 0 1 229 154 A 54 38 0 0 0 131 154 Z"
          fill={sku.coreColor}
          fillOpacity="0.55"
        />
      </svg>
    </div>
  );
}

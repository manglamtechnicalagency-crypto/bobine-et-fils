import { useId } from "react";
import { PALETTE } from "@/config/brand";
import type { SkuRollGraphicProps, SkuRollSize } from "@/types/components";
import {
  WOUND_RING_RADII,
  resolveTapeRollSize,
  splitSkuNameLines,
} from "@/components/ui/skuRollCanvas";

export type { SkuRollGraphicProps, SkuRollSize };

export function SkuRollGraphic({
  sku,
  size = 180,
  backdropTone,
  className = "",
}: SkuRollGraphicProps) {
  const uid = useId().replace(/:/g, "");
  const holeGradId = `tape-hole-grad-${sku.id}-${uid}`;
  const shadowBlurId = `tape-shadow-${sku.id}-${uid}`;
  const px = resolveTapeRollSize(size);
  const coreColor = sku.coreColor || "#C8A27A";
  const nameLines = splitSkuNameLines(sku.name);

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 200 200"
      aria-hidden="true"
      focusable="false"
      className={`block shrink-0 select-none ${className}`}
    >
      <defs>
        <radialGradient id={holeGradId} cx="42%" cy="38%" r="65%">
          <stop offset="0%" stopColor="rgba(36, 16, 30, 0.28)" />
          <stop offset="70%" stopColor="rgba(36, 16, 30, 0.14)" />
          <stop offset="100%" stopColor="rgba(36, 16, 30, 0.08)" />
        </radialGradient>
        <filter id={shadowBlurId} x="-15%" y="-15%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
      </defs>

      {/* Soft bottom-right cast drop shadow */}
      <circle
        cx="106"
        cy="108"
        r="86"
        fill="rgba(36, 16, 30, 0.24)"
        filter={`url(#${shadowBlurId})`}
      />
      <circle cx="102.5" cy="104" r="86" fill="rgba(36, 16, 30, 0.18)" />

      {/* Outer wound tape band */}
      <circle
        cx="100"
        cy="100"
        r="86"
        fill={sku.accentColor}
        stroke={PALETTE.inkKraft}
        strokeWidth="2.6"
      />

      {/* Concentric micro-stroke rings simulating tightly wound tape layers */}
      {WOUND_RING_RADII.map((r, idx) => (
        <circle
          key={r}
          cx="100"
          cy="100"
          r={r}
          fill="none"
          stroke={
            idx % 2 === 0
              ? "rgba(36, 16, 30, 0.14)"
              : "rgba(255, 255, 255, 0.24)"
          }
          strokeWidth="0.85"
        />
      ))}

      {/* Subtle top-left specular highlight arc */}
      <path
        d="M 33 74 A 72 72 0 0 1 124 32"
        fill="none"
        stroke="rgba(255, 255, 255, 0.36)"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M 27 84 A 78 78 0 0 1 92 22"
        fill="none"
        stroke="rgba(255, 255, 255, 0.48)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Subtle bottom-right inner rim shading */}
      <path
        d="M 164 118 A 72 72 0 0 1 82 170"
        fill="none"
        stroke="rgba(36, 16, 30, 0.12)"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Subtle tape peel tab seam at outer right rim */}
      <path
        d="M 183 84 L 187.5 89 L 184.5 96"
        fill="none"
        stroke={PALETTE.inkKraft}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.65"
      />

      {/* Thin kraft cardboard core bevel */}
      <circle
        cx="100"
        cy="100"
        r="55"
        fill={coreColor}
        stroke={PALETTE.inkKraft}
        strokeWidth="2.2"
      />
      <path
        d="M 52 84 A 51 51 0 0 1 118 52"
        fill="none"
        stroke="rgba(255, 255, 255, 0.28)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Crisp off-white / cream paper core ring */}
      <circle
        cx="100"
        cy="100"
        r="49.5"
        fill="#FBF8F3"
        stroke="rgba(36, 16, 30, 0.25)"
        strokeWidth="1"
      />
      <circle
        cx="100"
        cy="100"
        r="46.5"
        fill="none"
        stroke="rgba(36, 16, 30, 0.1)"
        strokeWidth="0.7"
        strokeDasharray="3 3"
      />

      {/* Top: Miniature BOBINE (#681856) + & FILS (#F58220) two-part sticker badge */}
      <g transform="translate(100, 69)">
        <g transform="translate(-5, 0) rotate(-3.5)">
          <rect
            x="-20"
            y="-6.5"
            width="38"
            height="12.5"
            rx="1.5"
            fill={PALETTE.bgPlum}
          />
          <text
            x="-1"
            y="0.5"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#FFFFFF"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="0.6"
            style={{
              fontFamily:
                "var(--font-display), Impact, 'Arial Narrow', sans-serif",
            }}
          >
            BOBINE
          </text>
        </g>
        <g transform="translate(13, 5.5) rotate(2)">
          <rect
            x="-12"
            y="-4.2"
            width="24"
            height="8.4"
            rx="1.2"
            fill={PALETTE.stickerTangerine}
            stroke={PALETTE.bgPlumDeep}
            strokeWidth="0.75"
          />
          <text
            x="0"
            y="0.3"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#FFFFFF"
            fontSize="5.4"
            fontWeight="800"
            letterSpacing="0.4"
            style={{
              fontFamily: "var(--font-body), sans-serif",
            }}
          >
            &amp; FILS
          </text>
        </g>
      </g>

      {/* Center: Stacked bold condensed sku.name */}
      {nameLines.length === 2 ? (
        <>
          <text
            x="100"
            y="90.5"
            textAnchor="middle"
            fill={PALETTE.inkKraft}
            fontSize="13.5"
            fontWeight="700"
            letterSpacing="0.45"
            style={{
              fontFamily:
                "var(--font-display), Impact, 'Arial Narrow', sans-serif",
            }}
          >
            {nameLines[0]}
          </text>
          <text
            x="100"
            y="118.5"
            textAnchor="middle"
            fill={PALETTE.bgPlumDeep}
            fontSize="13.5"
            fontWeight="700"
            letterSpacing="0.45"
            style={{
              fontFamily:
                "var(--font-display), Impact, 'Arial Narrow', sans-serif",
            }}
          >
            {nameLines[1]}
          </text>
        </>
      ) : (
        <text
          x="100"
          y="91"
          textAnchor="middle"
          fill={PALETTE.inkKraft}
          fontSize="13.5"
          fontWeight="700"
          letterSpacing="0.45"
          style={{
            fontFamily:
              "var(--font-display), Impact, 'Arial Narrow', sans-serif",
          }}
        >
          {nameLines[0]}
        </text>
      )}

      {/* Subtle center hole cut-out revealing backdrop tone or hollow shadow */}
      <circle
        cx="100"
        cy="100"
        r="6.2"
        fill={backdropTone ?? `url(#${holeGradId})`}
        stroke={coreColor}
        strokeWidth="1.4"
      />
      <path
        d="M 94.5 98 A 6.2 6.2 0 0 1 105.5 98"
        fill="none"
        stroke="rgba(36, 16, 30, 0.34)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Bottom: Micro spec line (e.g. 48MM • 66M) */}
      <text
        x="100"
        y="132"
        textAnchor="middle"
        fill={PALETTE.bgPlumDeep}
        fontSize="6.8"
        fontWeight="800"
        letterSpacing="0.7"
        style={{
          fontFamily: "var(--font-body), sans-serif",
        }}
      >
        {sku.coreSpec}
      </text>
    </svg>
  );
}

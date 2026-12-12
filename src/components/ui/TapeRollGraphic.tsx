import { useId } from "react";
import { PALETTE } from "@/config/brand";
import type { SkuItem } from "@/types/brand";

export type TapeRollSize = "sm" | "md" | "lg" | "hero" | number;

const SIZE_MAP: Record<"sm" | "md" | "lg" | "hero", number> = {
  sm: 72,
  md: 112,
  lg: 224,
  hero: 320,
};

export interface TapeRollGraphicProps {
  sku: SkuItem;
  size?: TapeRollSize;
  backdropTone?: string;
  className?: string;
}

export function resolveTapeRollSize(size: TapeRollSize = "md"): number {
  if (typeof size === "number") return size;
  return SIZE_MAP[size];
}

export function splitSkuNameLines(name: string): [string, string] | [string] {
  const upper = name.trim().toUpperCase();
  const spaceIdx = upper.indexOf(" ");
  if (spaceIdx > 0) {
    return [upper.slice(0, spaceIdx), upper.slice(spaceIdx + 1)];
  }
  const hyphenIdx = upper.indexOf("-");
  if (hyphenIdx > 0) {
    return [upper.slice(0, hyphenIdx + 1), upper.slice(hyphenIdx + 1)];
  }
  return [upper];
}

const WOUND_RING_RADII = [82, 78, 74, 70, 66, 62, 58] as const;

export function TapeRollGraphic({
  sku,
  size = "md",
  backdropTone,
  className = "",
}: TapeRollGraphicProps) {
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

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/**
 * Draws a layered top-down wound-tape roll sprite centered at (0, 0) with
 * outer radius `radius`, matching `TapeRollGraphic` for high-DPI Canvas / Matter.js.
 */
export function drawTapeRollSprite(
  ctx: CanvasRenderingContext2D,
  sku: SkuItem,
  radius: number
): void {
  const scale = radius / 86;
  const coreColor = sku.coreColor || "#C8A27A";
  const nameLines = splitSkuNameLines(sku.name);

  ctx.save();
  ctx.scale(scale, scale);

  // Soft bottom-right cast drop shadow
  ctx.save();
  ctx.fillStyle = "rgba(36, 16, 30, 0.22)";
  ctx.beginPath();
  ctx.arc(4.5, 6, 86, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Outer wound tape band
  ctx.beginPath();
  ctx.arc(0, 0, 86, 0, Math.PI * 2);
  ctx.fillStyle = sku.accentColor;
  ctx.fill();
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = PALETTE.inkKraft;
  ctx.stroke();

  // Concentric micro-stroke rings simulating tightly wound layers
  for (let i = 0; i < WOUND_RING_RADII.length; i += 1) {
    ctx.beginPath();
    ctx.arc(0, 0, WOUND_RING_RADII[i], 0, Math.PI * 2);
    ctx.strokeStyle =
      i % 2 === 0 ? "rgba(36, 16, 30, 0.14)" : "rgba(255, 255, 255, 0.24)";
    ctx.lineWidth = 0.85;
    ctx.stroke();
  }

  // Subtle top-left specular highlight arc
  ctx.beginPath();
  ctx.arc(0, 0, 72, Math.PI * 1.12, Math.PI * 1.62);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.36)";
  ctx.lineWidth = 5.5;
  ctx.lineCap = "round";
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, 78, Math.PI * 1.07, Math.PI * 1.46);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.48)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Subtle bottom-right inner rim shading
  ctx.beginPath();
  ctx.arc(0, 0, 72, Math.PI * 0.08, Math.PI * 0.58);
  ctx.strokeStyle = "rgba(36, 16, 30, 0.12)";
  ctx.lineWidth = 5;
  ctx.stroke();

  // Subtle tape peel tab seam at outer right rim
  ctx.beginPath();
  ctx.moveTo(83, -16);
  ctx.lineTo(87.5, -11);
  ctx.lineTo(84.5, -4);
  ctx.strokeStyle = "rgba(36, 16, 30, 0.65)";
  ctx.lineWidth = 1.6;
  ctx.lineJoin = "round";
  ctx.stroke();

  // Thin kraft cardboard bevel
  ctx.beginPath();
  ctx.arc(0, 0, 55, 0, Math.PI * 2);
  ctx.fillStyle = coreColor;
  ctx.fill();
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = PALETTE.inkKraft;
  ctx.stroke();

  // Crisp off-white / cream paper core ring
  ctx.beginPath();
  ctx.arc(0, 0, 49.5, 0, Math.PI * 2);
  ctx.fillStyle = "#FBF8F3";
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = "rgba(36, 16, 30, 0.25)";
  ctx.stroke();

  // Top: Miniature BOBINE + & FILS two-part sticker badge
  ctx.save();
  ctx.translate(0, -31);

  ctx.save();
  ctx.translate(-5, 0);
  ctx.rotate((-3.5 * Math.PI) / 180);
  drawRoundedRectPath(ctx, -20, -6.5, 38, 12.5, 1.5);
  ctx.fillStyle = PALETTE.bgPlum;
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 8.5px Impact, 'Arial Narrow', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("BOBINE", -1, 0.5);
  ctx.restore();

  ctx.save();
  ctx.translate(13, 5.5);
  ctx.rotate((2 * Math.PI) / 180);
  drawRoundedRectPath(ctx, -12, -4.2, 24, 8.4, 1.2);
  ctx.fillStyle = PALETTE.stickerTangerine;
  ctx.fill();
  ctx.lineWidth = 0.75;
  ctx.strokeStyle = PALETTE.bgPlumDeep;
  ctx.stroke();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "800 5.4px 'Plus Jakarta Sans', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("& FILS", 0, 0.3);
  ctx.restore();

  ctx.restore();

  // Center: Stacked bold condensed sku.name
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.font = "700 13.5px Impact, 'Arial Narrow', sans-serif";
  if (nameLines.length === 2) {
    ctx.fillStyle = PALETTE.inkKraft;
    ctx.fillText(nameLines[0], 0, -9.5);
    ctx.fillStyle = PALETTE.bgPlumDeep;
    ctx.fillText(nameLines[1], 0, 18.5);
  } else {
    ctx.fillStyle = PALETTE.inkKraft;
    ctx.fillText(nameLines[0], 0, -9);
  }

  // Subtle center hole cut-out with hollow shadow
  const holeGrad = ctx.createRadialGradient(-1.2, -1.4, 0.5, 0, 0, 6.2);
  holeGrad.addColorStop(0, "rgba(36, 16, 30, 0.28)");
  holeGrad.addColorStop(0.7, "rgba(36, 16, 30, 0.14)");
  holeGrad.addColorStop(1, "rgba(36, 16, 30, 0.08)");
  ctx.beginPath();
  ctx.arc(0, 0, 6.2, 0, Math.PI * 2);
  ctx.fillStyle = holeGrad;
  ctx.fill();
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = coreColor;
  ctx.stroke();

  // Bottom: Micro spec line
  ctx.fillStyle = PALETTE.bgPlumDeep;
  ctx.font = "800 6.8px 'Plus Jakarta Sans', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(sku.coreSpec, 0, 32);

  ctx.restore();
}

/**
 * Client-safe helper that rasterizes a `TapeRollGraphic` sprite to a PNG data URL.
 */
export function rasterizeTapeRollDataUrl(sku: SkuItem, size = 180): string {
  if (typeof document === "undefined") return "";
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  ctx.translate(size / 2, size / 2);
  drawTapeRollSprite(ctx, sku, size * 0.43);
  return canvas.toDataURL("image/png");
}

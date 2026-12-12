import { PALETTE, SKUS } from "@/config/brand";
import type { HeroTapeFallbackProps } from "@/types/components";
import { TapeRollGraphic } from "@/components/ui/TapeRollGraphic";

export function HeroTapeFallback({
  activeSku,
  className = "",
}: HeroTapeFallbackProps) {
  const sku = activeSku ?? SKUS[0];

  return (
    <div
      aria-hidden="true"
      className={
        className
          ? `relative w-full max-w-[360px] aspect-square mx-auto flex items-center justify-center select-none ${className}`
          : "relative w-full max-w-[360px] aspect-square mx-auto flex items-center justify-center select-none"
      }
    >
      {/* Layered Acid Lime wound-roll fallback with subtle 3D cylinder base */}
      <div className="relative z-10 flex items-center justify-center w-full h-full">
        <div
          aria-hidden="true"
          style={{
            backgroundColor: sku.accentColor,
            borderColor: PALETTE.inkKraft,
          }}
          className="absolute w-[84%] h-[84%] translate-y-3 rounded-full border-[3px] shadow-[6px_12px_0_rgba(36,16,30,0.24)]"
        />
        <TapeRollGraphic
          sku={sku}
          size="hero"
          backdropTone={PALETTE.bgPink}
          className="relative z-10 w-[86%] h-[86%]"
        />
      </div>

      {/* Unspooling translucent tape strip feeding downward into Section 2 */}
      <svg
        viewBox="0 0 64 160"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        style={{ height: "76px", opacity: 0.9 }}
        className="pointer-events-none absolute left-1/2 -bottom-10 z-0 w-12 -translate-x-1/2"
      >
        <path
          d="M 6 0 L 58 0 L 55 144 L 44 156 L 32 146 L 20 158 L 8 144 Z"
          fill={PALETTE.tapeTranslucent}
          stroke="rgba(36, 16, 30, 0.28)"
          strokeWidth="2"
        />
        <line
          x1="14"
          y1="0"
          x2="14"
          y2="142"
          stroke="rgba(255, 255, 255, 0.55)"
          strokeWidth="3"
        />
      </svg>
    </div>
  );
}

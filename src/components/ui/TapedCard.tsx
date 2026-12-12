import type { ReactNode } from "react";
import { PALETTE } from "@/config/brand";
import type { MaskingTapeStripProps } from "@/types/components";

export type { MaskingTapeStripProps };

export function MaskingTapeStrip({
  rotationDeg = -12,
  orientation = "horizontal",
  className = "",
}: MaskingTapeStripProps) {
  const isVertical = orientation === "vertical";
  const clipClass = isVertical
    ? "tape-sticker-serrated-vertical"
    : "tape-sticker-serrated-sides";
  const defaultSize = isVertical ? "h-16 w-6" : "h-6 w-20";

  return (
    <span
      aria-hidden="true"
      style={{
        transform: `rotate(${rotationDeg}deg)`,
        filter: "drop-shadow(0 1px 2px rgba(36, 16, 30, 0.18))",
      }}
      className={`pointer-events-none inline-block select-none ${className}`}
    >
      <span
        style={{
          backgroundColor: PALETTE.tapeTranslucent,
          backgroundImage:
            "linear-gradient(115deg, rgba(255, 255, 255, 0.42) 0%, rgba(255, 249, 208, 0.12) 48%, rgba(212, 163, 115, 0.14) 100%)",
        }}
        className={`block ${defaultSize} ${clipClass}`}
      />
    </span>
  );
}

export interface TapedCardProps {
  children: ReactNode;
  tiltDeg?: number;
  tapePosition?: "top" | "corners";
  className?: string;
}

export function TapedCard({
  children,
  tiltDeg = 0,
  tapePosition = "corners",
  className = "",
}: TapedCardProps) {
  return (
    <article
      style={{
        backgroundColor: PALETTE.inkCream,
        color: PALETTE.inkKraft,
        transform: tiltDeg !== 0 ? `rotate(${tiltDeg}deg)` : undefined,
      }}
      className={`relative rounded-2xl border-2 border-[#241612] px-5 pt-7 pb-5 shadow-[4px_5px_0_#241612] ${className}`}
    >
      {tapePosition === "top" ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 left-1/2 z-20 -translate-x-1/2"
        >
          <MaskingTapeStrip
            rotationDeg={-2}
            className="h-5 w-20 [&>span]:h-full [&>span]:w-full"
          />
        </div>
      ) : (
        <>
          <MaskingTapeStrip
            rotationDeg={-12}
            className="absolute -top-2.5 left-4 z-20 h-4 w-12 [&>span]:h-full [&>span]:w-full"
          />
          <MaskingTapeStrip
            rotationDeg={12}
            className="absolute -top-2.5 right-4 z-20 h-4 w-12 [&>span]:h-full [&>span]:w-full"
          />
        </>
      )}
      <div className="relative z-10">{children}</div>
    </article>
  );
}

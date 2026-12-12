import type { ReactNode } from "react";
import { PALETTE } from "@/config/brand";

export interface StickerBadgeProps {
  children: ReactNode;
  bgColor?: string;
  textColor?: string;
  tiltDeg?: number;
  showTapeCorners?: boolean;
  "aria-hidden"?: boolean | "true" | "false";
  className?: string;
}

export function StickerBadge({
  children,
  bgColor = PALETTE.accentYellow,
  textColor = PALETTE.inkKraft,
  tiltDeg = -3,
  showTapeCorners = true,
  "aria-hidden": ariaHidden,
  className = "",
}: StickerBadgeProps) {
  return (
    <span
      aria-hidden={ariaHidden}
      style={{
        backgroundColor: bgColor,
        color: textColor,
        transform: `rotate(${tiltDeg}deg)`,
      }}
      className={`relative inline-flex items-center justify-center rounded-xl border-2 border-[#241612] px-3 py-1 font-body font-extrabold tracking-wide shadow-[2px_3px_0_#241612] select-none ${className}`}
    >
      {showTapeCorners ? (
        <>
          <span
            aria-hidden="true"
            className="tape-strip-translucent pointer-events-none absolute -top-1.5 -left-2 h-2.5 w-5 -rotate-12 rounded-[2px]"
          />
          <span
            aria-hidden="true"
            className="tape-strip-translucent pointer-events-none absolute -bottom-1.5 -right-2 h-2.5 w-5 -rotate-12 rounded-[2px]"
          />
        </>
      ) : null}
      <span className="relative z-10">{children}</span>
    </span>
  );
}

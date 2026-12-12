import type { ReactNode } from "react";
import { PALETTE } from "@/config/brand";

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
        <span
          aria-hidden="true"
          className="tape-strip-translucent pointer-events-none absolute -top-3 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-2 rounded-[2px]"
        />
      ) : (
        <>
          <span
            aria-hidden="true"
            className="tape-strip-translucent pointer-events-none absolute -top-2.5 left-4 h-4 w-12 -rotate-12 rounded-[2px]"
          />
          <span
            aria-hidden="true"
            className="tape-strip-translucent pointer-events-none absolute -top-2.5 right-4 h-4 w-12 rotate-12 rounded-[2px]"
          />
        </>
      )}
      <div className="relative z-10">{children}</div>
    </article>
  );
}

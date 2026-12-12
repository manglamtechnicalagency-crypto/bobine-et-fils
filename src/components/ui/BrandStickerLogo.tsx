import { PALETTE } from "@/config/brand";
import type {
  BrandStickerLogoProps,
  BrandStickerLogoSize,
} from "@/types/components";

const SIZE_CLASSES: Record<
  BrandStickerLogoSize,
  {
    wrapper: string;
    primary: string;
    secondary: string;
  }
> = {
  xs: {
    wrapper: "pr-2 pb-1.5",
    primary: "px-2.5 py-0.5 text-lg leading-none tracking-[0.04em]",
    secondary:
      "-right-1.5 -bottom-1 px-1.5 py-0.5 text-[9px] leading-none tracking-[0.06em]",
  },
  sm: {
    wrapper: "pr-3 pb-2",
    primary: "px-3.5 py-1 text-2xl leading-none tracking-[0.04em]",
    secondary:
      "-right-1 -bottom-0.5 px-2 py-0.5 text-[11px] leading-none tracking-[0.07em]",
  },
  md: {
    wrapper: "pr-4 pb-2.5",
    primary: "px-4 py-1.5 text-3xl sm:text-4xl leading-none tracking-[0.04em]",
    secondary:
      "-right-1 bottom-0 px-2.5 py-1 text-xs sm:text-sm leading-none tracking-[0.07em]",
  },
  lg: {
    wrapper: "pr-5 pb-3.5",
    primary: "px-6 py-2 text-4xl sm:text-5xl leading-none tracking-[0.04em]",
    secondary:
      "-right-1 bottom-0 px-3 py-1 text-sm sm:text-base leading-none tracking-[0.08em]",
  },
};

export function BrandStickerLogo({
  size = "md",
  decorative = true,
  className = "",
}: BrandStickerLogoProps) {
  const styles = SIZE_CLASSES[size];

  return (
    <span
      aria-hidden={decorative ? true : undefined}
      className={`relative inline-flex items-start select-none ${styles.wrapper} ${className}`}
    >
      {/* Primary serrated tape sticker: BOBINE */}
      <span
        style={{
          transform: "rotate(-3.5deg)",
          filter: "drop-shadow(0 3px 0 rgba(42, 10, 34, 0.35))",
        }}
        className="inline-block"
      >
        <span
          style={{
            backgroundColor: PALETTE.bgPlum,
            color: "#FFFFFF",
          }}
          className={`tape-sticker-serrated-sides inline-flex items-center justify-center font-display uppercase ${styles.primary}`}
        >
          BOBINE
        </span>
      </span>

      {/* Secondary overlapping tab: & FILS */}
      <span
        style={{
          transform: "rotate(2deg)",
          filter: "drop-shadow(0 2px 0 rgba(74, 15, 61, 0.35))",
        }}
        className={`absolute z-10 inline-block ${styles.secondary}`}
      >
        <span
          style={{
            backgroundColor: PALETTE.stickerTangerine,
            color: "#FFFFFF",
            textShadow:
              "-1px -1px 0 #4A0F3D, 1px -1px 0 #4A0F3D, -1px 1px 0 #4A0F3D, 1px 1px 0 #4A0F3D, 0 1px 0 #4A0F3D",
          }}
          className="tape-sticker-serrated-sides inline-flex items-center justify-center px-2 py-0.5 font-body font-extrabold uppercase whitespace-nowrap"
        >
          &amp; FILS
        </span>
      </span>
    </span>
  );
}

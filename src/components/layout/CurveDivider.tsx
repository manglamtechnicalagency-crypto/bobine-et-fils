import type { CurveDividerProps } from "@/types/components";

const PATH_VARIANTS: Record<NonNullable<CurveDividerProps["variant"]>, string> = {
  hill: "M0,96 L0,64 Q720,-24 1440,64 L1440,96 Z",
  valley: "M0,96 L0,16 Q720,104 1440,16 L1440,96 Z",
  wave: "M0,96 L0,48 C360,96 1080,0 1440,54 L1440,96 Z",
};

export function CurveDivider({
  topColor,
  bottomColor,
  variant = "hill",
  flip = false,
  className = "",
}: CurveDividerProps) {
  const pathD = PATH_VARIANTS[variant];

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none select-none -my-px ${className}`}
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        className={`block w-full h-12 sm:h-16 md:h-20 ${flip ? "-scale-x-100" : ""}`}
      >
        <path d={pathD} fill={bottomColor} />
      </svg>
    </div>
  );
}

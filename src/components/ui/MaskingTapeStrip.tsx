import type { MaskingTapeStripProps } from "@/types/components";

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
          backgroundColor: "rgba(255, 249, 208, 0.72)",
          backgroundImage:
            "linear-gradient(115deg, rgba(255, 255, 255, 0.42) 0%, rgba(255, 249, 208, 0.12) 48%, rgba(212, 163, 115, 0.14) 100%)",
        }}
        className={`block ${defaultSize} ${clipClass}`}
      />
    </span>
  );
}

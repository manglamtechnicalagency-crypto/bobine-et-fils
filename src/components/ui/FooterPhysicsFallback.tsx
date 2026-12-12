"use client";

import { FOOTER_PHYSICS_SKUS, PALETTE } from "@/config/brand";
import type { FooterPhysicsFallbackProps } from "@/types/components";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";
import { SkuRollGraphic } from "@/components/ui/SkuRollGraphic";

export function FooterPhysicsFallback({
  skus = FOOTER_PHYSICS_SKUS,
  onSelectSku,
  className = "",
}: FooterPhysicsFallbackProps) {
  const { reducedMotion, playTactileSound } = useMotionPreferences();

  return (
    <div
      className={`h-[220px] w-full flex items-center justify-center px-3 sm:px-6 ${className}`}
    >
      <div className="flex w-full max-w-4xl items-center justify-around gap-3 sm:gap-6">
        {skus.map((sku, index) => {
          const tilt = index % 2 === 0 ? "-rotate-6" : "rotate-6";
          return (
            <button
              key={sku.id}
              type="button"
              onClick={() => {
                playTactileSound("pop");
                onSelectSku?.(sku.id);
              }}
              aria-label={`${sku.tabLabel} — ${sku.subtitle}`}
              className={`group relative flex flex-col items-center rounded-2xl p-2 ${
                reducedMotion
                  ? "transition-none"
                  : "transition-transform duration-150 hover:-translate-y-1.5"
              } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D131] cursor-pointer ${tilt}`}
            >
              <SkuRollGraphic
                sku={sku}
                size={96}
                backdropTone={PALETTE.bgPlum}
                className={`w-16 h-16 sm:w-24 sm:h-24 ${
                  reducedMotion
                    ? "transition-none"
                    : "transition-transform group-hover:scale-105"
                }`}
              />
              <span
                style={{
                  backgroundColor: PALETTE.inkCream,
                  borderColor: PALETTE.inkKraft,
                  color: PALETTE.inkKraft,
                  boxShadow: `2px 2px 0 ${PALETTE.inkKraft}`,
                }}
                className="mt-2 rounded-full border-2 px-2.5 py-0.5 text-[11px] font-extrabold"
              >
                {sku.tabLabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

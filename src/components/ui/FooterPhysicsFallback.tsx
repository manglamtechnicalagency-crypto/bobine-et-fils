"use client";

import { SKUS } from "@/config/brand";
import type { FooterPhysicsFallbackProps } from "@/types/components";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";
import { SkuRollGraphic } from "./SkuRollGraphic";

export function FooterPhysicsFallback({
  skus = SKUS,
  onSelectSku,
  className = "",
}: FooterPhysicsFallbackProps) {
  const { playTactileSound } = useMotionPreferences();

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
              className={`group relative flex flex-col items-center rounded-2xl p-2 transition-transform duration-150 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D131] cursor-pointer ${tilt}`}
            >
              <SkuRollGraphic
                sku={sku}
                size={96}
                className="w-16 h-16 sm:w-24 sm:h-24 transition-transform group-hover:scale-105"
              />
              <span className="mt-2 rounded-full border-2 border-[#241612] bg-[#FFF7F0] px-2.5 py-0.5 text-[11px] font-extrabold text-[#241612] shadow-[2px_2px_0_#241612]">
                {sku.tabLabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

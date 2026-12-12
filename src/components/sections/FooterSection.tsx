"use client";

import { FOOTER, PALETTE } from "@/config/brand";
import type { FooterSectionProps } from "@/types/components";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";
import { CurveDivider } from "@/components/layout/CurveDivider";
import { FooterPhysicsFallback } from "@/components/ui/FooterPhysicsFallback";

export function FooterSection({
  onSelectSku,
  physicsSlot,
}: FooterSectionProps) {
  const { playTactileSound } = useMotionPreferences();

  return (
    <footer
      id={FOOTER.id}
      className="relative overflow-x-clip"
      style={{ backgroundColor: PALETTE.bgPlum, color: PALETTE.inkCream }}
    >
      <CurveDivider
        topColor={PALETTE.bgPink}
        bottomColor={PALETTE.bgPlum}
        variant="valley"
      />

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {/* Top Tagline */}
        <p
          className="font-body text-sm sm:text-base font-semibold"
          style={{ color: PALETTE.bgPink }}
        >
          {FOOTER.tagline}
        </p>

        {/* 4-Column Utility Navigation Grid */}
        <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-4">
          {FOOTER.columns.map((column) => (
            <div key={column.title}>
              <h2
                className="font-body text-xs font-extrabold uppercase tracking-[0.16em]"
                style={{ color: PALETTE.accentYellow }}
              >
                {column.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.skuId ? (
                      <button
                        type="button"
                        onClick={() => {
                          playTactileSound("pop");
                          onSelectSku(link.skuId!);
                        }}
                        className="cursor-pointer rounded text-left font-body text-sm font-medium text-[#FFF7F0] underline-offset-4 transition-colors hover:text-[#F7D131] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D131]"
                      >
                        {link.label}
                      </button>
                    ) : (
                      <a
                        href={link.href ?? "#footer"}
                        onClick={() => playTactileSound("tap")}
                        className="rounded font-body text-sm font-medium text-[#FFF7F0] underline-offset-4 transition-colors hover:text-[#F7D131] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D131]"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Oversized Wordmark cleanly separated ABOVE physics stage */}
        <div className="mt-14 text-center select-none">
          <p
            className="font-display uppercase text-[clamp(3rem,11vw,8.25rem)] leading-[0.88] tracking-tight"
            style={{ color: PALETTE.inkCream }}
          >
            {FOOTER.wordmarkTop}
          </p>
          <p
            className="mt-1 font-display uppercase text-[clamp(1.75rem,4.5vw,3.5rem)] leading-none tracking-wide"
            style={{ color: PALETTE.accentYellow }}
          >
            {FOOTER.wordmarkBottom}
          </p>
        </div>

        {/* Dedicated Physics Stage Strip (zero overlap with wordmark or legal bar) */}
        <div className="mt-10">
          <p
            className="mb-2.5 text-center font-body text-xs font-extrabold uppercase tracking-[0.16em]"
            style={{ color: PALETTE.bgPink }}
          >
            {FOOTER.physicsHint}
          </p>

          <div className="h-[220px] w-full overflow-hidden rounded-2xl border-2 border-[#FFF7F0]/20 bg-[#2A0B1E]">
            {physicsSlot ?? (
              <FooterPhysicsFallback onSelectSku={onSelectSku} />
            )}
          </div>
        </div>

        {/* Unobstructed Copyright & Legal Bar with safe padding for fixed MotionToggle */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#FFF7F0]/15 pt-6 pb-24 text-xs sm:flex-row sm:text-sm lg:pb-16">
          <p className="font-body text-[#FFF7F0]">{FOOTER.copyright}</p>
          <ul className="flex flex-wrap items-center gap-6">
            {FOOTER.legalLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => playTactileSound("tap")}
                  className="rounded font-body font-semibold text-[#FFF7F0] underline-offset-4 hover:text-[#F7D131] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D131]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

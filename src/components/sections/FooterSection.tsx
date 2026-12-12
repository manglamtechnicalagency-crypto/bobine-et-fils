"use client";

import Link from "next/link";
import { useRef } from "react";
import { Instagram, Mail, MapPin } from "lucide-react";
import { FOOTER, PALETTE, TRADE_CONTACT } from "@/config/brand";
import type { FooterLinkItem } from "@/types/brand";
import type { FooterSectionProps } from "@/types/components";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";
import { useStockistDrawer } from "@/components/layout/StockistDrawerProvider";
import { useScrollChoreography } from "@/components/motion/useScrollChoreography";
import { CurveDivider } from "@/components/layout/CurveDivider";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { FooterPhysicsFallback } from "@/components/ui/FooterPhysicsFallback";

const FOOTER_ITEM_CLASS =
  "cursor-pointer rounded text-left font-body text-sm font-medium text-[#FFF7F0] underline-offset-4 transition-colors hover:text-[#F7D131] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D131]";

const FOOTER_ACTION_CIRCLE_CLASS =
  "inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-[#241612] shadow-[2px_3px_0_#24101E] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D131]";

export function FooterSection({
  onSelectSku,
  physicsSlot,
}: FooterSectionProps) {
  const { playTactileSound } = useMotionPreferences();
  const { openDrawer } = useStockistDrawer();
  const footerRef = useRef<HTMLElement | null>(null);

  useScrollChoreography(footerRef, (_ctx, gsap) => {
    const scope = footerRef.current;
    if (!scope) return;

    const wordmark = scope.querySelector('[data-scroll="footer-wordmark"]');
    if (wordmark && wordmark.getBoundingClientRect().top > window.innerHeight * 0.92) {
      gsap.from(wordmark, {
        y: 18,
        scale: 0.96,
        duration: 0.26,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: wordmark,
          start: "top 90%",
          once: true,
        },
      });
    }
  });

  const renderFooterLink = (link: FooterLinkItem) => {
    if (link.skuId) {
      const skuId = link.skuId;
      return (
        <button
          type="button"
          onClick={() => {
            playTactileSound("pop");
            onSelectSku(skuId);
          }}
          className={FOOTER_ITEM_CLASS}
        >
          {link.label}
        </button>
      );
    }

    if (link.stockistCity) {
      const city = link.stockistCity;
      return (
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => {
            playTactileSound("tap");
            openDrawer(city);
          }}
          className={FOOTER_ITEM_CLASS}
        >
          {link.label}
        </button>
      );
    }

    if (link.action === "stockists") {
      return (
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => {
            playTactileSound("tap");
            openDrawer("All");
          }}
          className={FOOTER_ITEM_CLASS}
        >
          {link.label}
        </button>
      );
    }

    if (link.action === "trade") {
      return (
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => {
            playTactileSound("tap");
            openDrawer("All", { trade: true });
          }}
          className={FOOTER_ITEM_CLASS}
        >
          {link.label}
        </button>
      );
    }

    if (link.href) {
      return (
        <a
          href={link.href}
          target={link.external ? "_blank" : undefined}
          rel={link.external ? "noopener noreferrer" : undefined}
          onClick={() => playTactileSound("tap")}
          className={FOOTER_ITEM_CLASS}
        >
          {link.label}
          {link.external ? (
            <span className="sr-only"> (opens in new tab)</span>
          ) : null}
        </a>
      );
    }

    return null;
  };

  return (
    <footer
      ref={footerRef}
      id={FOOTER.id}
      className="relative overflow-x-clip paper-grain"
      style={{ backgroundColor: PALETTE.bgPlum, color: PALETTE.inkCream }}
    >
      <CurveDivider
        topColor={PALETTE.bgPink}
        bottomColor={PALETTE.bgPlum}
        variant="valley"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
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
                  <li key={link.label}>{renderFooterLink(link)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Centered Stacked Brand Wordmark + Social/Contact Actions cleanly separated ABOVE physics stage */}
        <div data-scroll="footer-wordmark" className="mt-14 flex flex-col items-center text-center">
          <div className="flex flex-col items-center select-none">
            <span className="sr-only">{FOOTER.wordmarkTop} — </span>
            <StickerBadge
              variant="logo"
              size="lg"
              decorative
              className="-rotate-2 origin-center"
            />
            <p
              className="mt-3 font-display uppercase text-[clamp(3rem,10vw,7.5rem)] leading-[0.9] tracking-tight type-extruded rotate-[1.2deg]"
              style={{ color: "#FFFFFF" }}
            >
              {FOOTER.wordmarkBottom}
            </p>
          </div>

          <div
            className="mt-7 flex flex-wrap items-center justify-center gap-4"
            aria-label="Quick contact and stockist actions"
          >
            <button
              type="button"
              aria-label="Find a stockist"
              aria-haspopup="dialog"
              onClick={() => {
                playTactileSound("tap");
                openDrawer("All");
              }}
              style={{
                backgroundColor: PALETTE.bgPink,
                color: PALETTE.inkKraft,
              }}
              className={FOOTER_ACTION_CIRCLE_CLASS}
            >
              <MapPin
                className="h-5 w-5"
                aria-hidden="true"
                focusable="false"
              />
            </button>

            <a
              href={`mailto:${TRADE_CONTACT.email}`}
              aria-label={`Email ${TRADE_CONTACT.email}`}
              onClick={() => playTactileSound("tap")}
              style={{
                backgroundColor: PALETTE.bgPink,
                color: PALETTE.inkKraft,
              }}
              className={FOOTER_ACTION_CIRCLE_CLASS}
            >
              <Mail
                className="h-5 w-5"
                aria-hidden="true"
                focusable="false"
              />
            </a>

            <a
              href="https://instagram.com/bobineetfils"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @bobineetfils (opens in new tab)"
              onClick={() => playTactileSound("tap")}
              style={{
                backgroundColor: PALETTE.bgPink,
                color: PALETTE.inkKraft,
              }}
              className={FOOTER_ACTION_CIRCLE_CLASS}
            >
              <Instagram
                className="h-5 w-5"
                aria-hidden="true"
                focusable="false"
              />
            </a>
          </div>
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
                <Link
                  href={item.href}
                  onClick={() => playTactileSound("tap")}
                  className="rounded font-body font-semibold text-[#FFF7F0] underline-offset-4 hover:text-[#F7D131] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D131]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

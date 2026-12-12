"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import { Clock, ExternalLink, Mail, MapPin, X } from "lucide-react";
import {
  BRAND,
  CLOSING_BANNER,
  PALETTE,
  SKU_RECORD,
  STOCKISTS,
  TRADE_CONTACT,
} from "@/config/brand";
import type { StockistCity } from "@/types/brand";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";
import { useStockistDrawer } from "@/components/layout/StockistDrawerProvider";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { TactileButton } from "@/components/ui/TactileButton";

const CITY_TABS: readonly StockistCity[] = [
  "All",
  "Paris",
  "Lyon",
  "Nantes",
  "Bordeaux",
];

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function StockistDrawer() {
  const { isOpen, activeCity, tradeFocused, closeDrawer, setActiveCity } =
    useStockistDrawer();
  const { reducedMotion, playTactileSound } = useMotionPreferences();

  const drawerRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const tradeSectionRef = useRef<HTMLDivElement | null>(null);
  const tradeLinkRef = useRef<HTMLAnchorElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  const filteredStockists =
    activeCity === "All"
      ? STOCKISTS
      : STOCKISTS.filter((stockist) => stockist.city === activeCity);

  const tradeMailtoHref = `mailto:${TRADE_CONTACT.tradeEmail}?subject=${encodeURIComponent(
    TRADE_CONTACT.subject
  )}`;

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
    }

    if (!isOpen && wasOpenRef.current) {
      previousFocusRef.current?.focus();
    }

    wasOpenRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const rafId = window.requestAnimationFrame(() => {
      if (tradeFocused) {
        tradeSectionRef.current?.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "nearest",
        });
        tradeLinkRef.current?.focus({ preventScroll: true });
      } else {
        closeButtonRef.current?.focus();
      }
    });

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        playTactileSound("peel");
        closeDrawer();
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) return;

      const focusables = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.getClientRects().length > 0);

      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !drawerRef.current.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !drawerRef.current.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, tradeFocused, reducedMotion, closeDrawer, playTactileSound]);

  if (!isOpen) return null;

  const handleCityTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % CITY_TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + CITY_TABS.length) % CITY_TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = CITY_TABS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      playTactileSound("tap");
      setActiveCity(CITY_TABS[nextIndex]);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => {
          playTactileSound("peel");
          closeDrawer();
        }}
        className="fixed inset-0 bg-[#241612]/70 backdrop-blur-xs"
      />

      {/* Slide-over dialog panel */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="stockist-drawer-title"
        style={{
          backgroundColor: PALETTE.inkCream,
          color: PALETTE.inkKraft,
        }}
        className="relative z-10 flex h-full w-full max-w-xl flex-col border-l-4 border-[#241612] shadow-[-8px_0_0_#241612]"
      >
        {/* Drawer Header */}
        <div
          style={{
            backgroundColor: PALETTE.bgPlum,
            color: PALETTE.inkCream,
          }}
          className="flex items-start justify-between gap-4 border-b-4 border-[#241612] px-5 py-5 sm:px-6"
        >
          <div>
            <p
              className="font-body text-xs font-extrabold uppercase tracking-[0.16em]"
              style={{ color: PALETTE.accentYellow }}
            >
              {CLOSING_BANNER.eyebrow}
            </p>
            <h2
              id="stockist-drawer-title"
              className="mt-1.5 font-display uppercase text-2xl sm:text-3xl leading-[0.98] tracking-tight"
              style={{ color: PALETTE.inkCream }}
            >
              {CLOSING_BANNER.ctaLabel}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => {
              playTactileSound("peel");
              closeDrawer();
            }}
            aria-label={BRAND.mobileMenuCloseAriaLabel}
            className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#241612] bg-[#FFF7F0] px-3.5 py-2 font-body text-xs font-extrabold tracking-wider text-[#241612] shadow-[2px_3px_0_#241612] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D131]"
          >
            <X className="h-4 w-4" aria-hidden="true" focusable="false" />
            <span>{BRAND.mobileMenuCloseLabel}</span>
          </button>
        </div>

        {/* City Filter Tabs */}
        <div className="border-b-2 border-[#241612]/20 bg-[#F3E7C9] px-5 py-3 sm:px-6">
          <div
            role="tablist"
            aria-label="Filter stockists by city"
            className="flex flex-wrap items-center gap-2"
          >
            {CITY_TABS.map((city, index) => {
              const isSelected = activeCity === city;
              return (
                <button
                  key={city}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`stockist-tab-${city}`}
                  aria-selected={isSelected}
                  aria-controls="stockist-list-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => {
                    playTactileSound("tap");
                    setActiveCity(city);
                  }}
                  onKeyDown={(event) => handleCityTabKeyDown(event, index)}
                  style={
                    isSelected
                      ? {
                          backgroundColor: PALETTE.accentYellow,
                          color: PALETTE.inkKraft,
                        }
                      : {
                          backgroundColor: PALETTE.inkCream,
                          color: PALETTE.inkKraft,
                        }
                  }
                  className={`min-h-[38px] cursor-pointer rounded-full border-2 px-3.5 py-1.5 font-body text-xs font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B122B] ${
                    isSelected
                      ? "border-[#241612] shadow-[2px_2px_0_#241612]"
                      : "border-[#241612]/40 hover:border-[#241612]"
                  }`}
                >
                  {city}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Body: Stockists List + Trade Inquiries Panel */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 space-y-6">
          <div
            role="tabpanel"
            id="stockist-list-panel"
            aria-labelledby={`stockist-tab-${activeCity}`}
            className="space-y-4"
          >
            {filteredStockists.map((stockist) => (
              <article
                key={stockist.id}
                style={{
                  backgroundColor: PALETTE.inkCream,
                  color: PALETTE.inkKraft,
                }}
                className="rounded-2xl border-2 border-[#241612] p-4 sm:p-5 shadow-[4px_5px_0_#241612]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <StickerBadge
                    bgColor={PALETTE.accentYellow}
                    textColor={PALETTE.inkKraft}
                    tiltDeg={0}
                    showTapeCorners={false}
                    className="text-[11px]"
                  >
                    {stockist.city} — {stockist.district}
                  </StickerBadge>

                  <TactileButton
                    href={stockist.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="cream"
                    size="sm"
                    soundKind="tap"
                    aria-label={`Open ${stockist.shopName} in Google Maps (opens in new tab)`}
                  >
                    <MapPin
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                      focusable="false"
                    />
                    <span>Google Maps</span>
                    <ExternalLink
                      className="h-3 w-3"
                      aria-hidden="true"
                      focusable="false"
                    />
                  </TactileButton>
                </div>

                <h3 className="mt-3 font-body text-base sm:text-lg font-extrabold text-[#241612]">
                  {stockist.shopName}
                </h3>

                <p className="mt-1 font-body text-sm font-medium leading-[1.45] text-[#241612]">
                  {stockist.address}
                </p>

                <p className="mt-1.5 inline-flex items-center gap-1.5 font-body text-xs font-bold text-[#3B122B]">
                  <Clock
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                    focusable="false"
                  />
                  <span>{stockist.hours}</span>
                </p>

                <ul
                  aria-label={`${stockist.shopName} — carried rolls`}
                  className="mt-3 flex flex-wrap gap-1.5 border-t border-[#241612]/20 pt-3"
                >
                  {(stockist.availableSkus ?? stockist.skusCarried).map(
                    (skuKey) => {
                      const sku = SKU_RECORD[skuKey];
                      return (
                        <li
                          key={sku.id}
                          style={{
                            backgroundColor: sku.accentColor,
                            color: sku.badgeInk,
                          }}
                          className="rounded-full border border-[#241612] px-2.5 py-0.5 font-body text-[11px] font-extrabold"
                        >
                          {sku.tabLabel}
                        </li>
                      );
                    }
                  )}
                </ul>
              </article>
            ))}
          </div>

          {/* Trade Inquiries Panel */}
          <div
            ref={tradeSectionRef}
            style={{
              backgroundColor: PALETTE.bgPlum,
              color: PALETTE.inkCream,
            }}
            className="rounded-2xl border-2 border-[#241612] p-5 shadow-[4px_5px_0_#241612]"
          >
            <h3
              className="font-display uppercase text-xl sm:text-2xl tracking-tight"
              style={{ color: PALETTE.accentYellow }}
            >
              {TRADE_CONTACT.heading}
            </h3>
            <p
              className="mt-2 font-body text-sm leading-[1.5]"
              style={{ color: PALETTE.inkCream }}
            >
              {TRADE_CONTACT.description}
            </p>
            <div className="mt-4">
              <a
                ref={tradeLinkRef}
                href={tradeMailtoHref}
                onClick={() => playTactileSound("peel")}
                style={{
                  backgroundColor: PALETTE.accentYellow,
                  color: PALETTE.inkKraft,
                }}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#241612] px-5 py-2.5 font-body text-sm font-extrabold tracking-tight shadow-[3px_4px_0_#241612] transition-transform duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_5px_0_#241612] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_2px_0_#241612] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D131]"
              >
                <Mail
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                  focusable="false"
                />
                <span>{TRADE_CONTACT.ctaLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import { X } from "lucide-react";
import {
  BRAND,
  CLOSING_BANNER,
  PALETTE,
  STOCKISTS,
  TRADE_CONTACT,
} from "@/config/brand";
import type { StockistCity } from "@/types/brand";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";
import { useStockistDrawer } from "@/components/layout/StockistDrawerProvider";
import {
  StockistCard,
  TradeInquiriesPanel,
} from "@/components/ui/StockistDrawerParts";

const CITY_TABS: readonly StockistCity[] = [
  "All",
  "Paris",
  "Lyon",
  "Nantes",
  "Bordeaux",
];

export function StockistDrawer() {
  const { isOpen, activeCity, tradeFocused, closeDrawer, setActiveCity } =
    useStockistDrawer();
  const { reducedMotion, playTactileSound } = useMotionPreferences();

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const tradeSectionRef = useRef<HTMLDivElement | null>(null);
  const tradeLinkRef = useRef<HTMLAnchorElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const filteredStockists =
    activeCity === "All"
      ? STOCKISTS
      : STOCKISTS.filter((stockist) => stockist.city === activeCity);

  const tradeMailtoHref = `mailto:${TRADE_CONTACT.tradeEmail}?subject=${encodeURIComponent(
    TRADE_CONTACT.subject
  )}`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        previousFocusRef.current =
          document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
        dialog.showModal();
      }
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

      const handleBackdropClick = (event: MouseEvent) => {
        if (event.target === dialog) {
          playTactileSound("peel");
          closeDrawer();
        }
      };
      dialog.addEventListener("click", handleBackdropClick);

      return () => {
        dialog.removeEventListener("click", handleBackdropClick);
        window.cancelAnimationFrame(rafId);
        document.body.style.overflow = previousOverflow;
      };
    }

    if (dialog.open) {
      dialog.close();
      previousFocusRef.current?.focus();
    }
  }, [isOpen, tradeFocused, reducedMotion, closeDrawer, playTactileSound]);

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
    <dialog
      ref={dialogRef}
      aria-labelledby="stockist-drawer-title"
      onCancel={(event) => {
        event.preventDefault();
        playTactileSound("peel");
        closeDrawer();
      }}
      style={{
        backgroundColor: PALETTE.inkCream,
        color: PALETTE.inkKraft,
      }}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-xl flex-col border-0 border-l-4 border-[#241612] p-0 shadow-[-8px_0_0_#241612] backdrop:bg-[#241612]/70 backdrop:backdrop-blur-xs open:flex"
    >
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

      <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 space-y-6">
        <div
          role="tabpanel"
          id="stockist-list-panel"
          aria-labelledby={`stockist-tab-${activeCity}`}
          className="space-y-4"
        >
          {filteredStockists.map((stockist) => (
            <StockistCard key={stockist.id} stockist={stockist} />
          ))}
        </div>

        <TradeInquiriesPanel
          tradeSectionRef={tradeSectionRef}
          tradeLinkRef={tradeLinkRef}
          tradeMailtoHref={tradeMailtoHref}
          onPlaySound={playTactileSound}
        />
      </div>
    </dialog>
  );
}

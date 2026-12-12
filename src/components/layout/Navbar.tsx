"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/config/brand";
import type { NavbarProps } from "@/types/components";
import { useMotionPreferences } from "./MotionPreferencesProvider";

export function Navbar({ links = NAV_LINKS }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { playTactileSound } = useMotionPreferences();
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const pathname = usePathname();

  const resolveSectionHref = (href: string) =>
    pathname && pathname !== "/" && href.startsWith("#") ? `/${href}` : href;

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        playTactileSound("peel");
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen, playTactileSound]);

  const handleToggleMobile = () => {
    playTactileSound("peel");
    setMobileOpen((prev) => !prev);
  };

  const handleNavClick = () => {
    playTactileSound("tap");
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFF7F0]/95 backdrop-blur-md border-b border-[#241612]/15 text-[#241612]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#241612] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#FFF7F0] focus:outline-2 focus:outline-offset-2 focus:outline-[#F7D131]"
      >
        {BRAND.skipLinkLabel}
      </a>

      <nav
        aria-label={BRAND.navAriaLabel}
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
      >
        <a
          href="#top"
          onClick={() => playTactileSound("tap")}
          className="inline-flex items-center gap-2 rounded-md px-1 py-1 text-lg font-extrabold tracking-tight text-[#241612] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B122B]"
        >
          <span
            aria-hidden="true"
            className="inline-block h-3.5 w-3.5 rounded-full border-2 border-[#241612] bg-[#F7D131]"
          />
          <span className="font-display text-xl sm:text-2xl tracking-wide">
            {BRAND.name}
          </span>
        </a>

        {/* Desktop navigation (>= 1024px) */}
        <div className="hidden lg:flex lg:items-center lg:gap-8">
          <ul className="flex items-center gap-6">
            {links.map((item) => (
              <li key={item.href}>
                <a
                  href={resolveSectionHref(item.href)}
                  onClick={() => playTactileSound("tap")}
                  className="rounded-md px-2 py-1.5 text-sm font-bold text-[#241612] transition-colors hover:text-[#3B122B] hover:underline hover:decoration-2 hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B122B]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={resolveSectionHref(BRAND.primaryCta.href)}
            onClick={() => playTactileSound("tap")}
            className="inline-flex min-h-[40px] items-center justify-center rounded-full border-2 border-[#241612] bg-[#F7D131] px-5 py-2 text-sm font-extrabold text-[#241612] shadow-[2px_3px_0_#241612] transition-transform active:translate-x-[1px] active:translate-y-[1px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B122B]"
          >
            {BRAND.primaryCta.label}
          </a>
        </div>

        {/* Mobile / Tablet torn masking-tape trigger (< 1024px) */}
        <button
          ref={toggleButtonRef}
          type="button"
          onClick={handleToggleMobile}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={
            mobileOpen ? BRAND.mobileMenuCloseAriaLabel : BRAND.mobileMenuAriaLabel
          }
          className="lg:hidden tape-tab-torn inline-flex min-h-[40px] min-w-[84px] items-center justify-center gap-1.5 px-4 py-2 text-xs font-extrabold tracking-wider text-[#241612] -rotate-2 transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B122B]"
        >
          {mobileOpen ? (
            <>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{BRAND.mobileMenuCloseLabel}</span>
            </>
          ) : (
            <span>{BRAND.mobileMenuLabel}</span>
          )}
        </button>
      </nav>

      {/* Mobile / Tablet drawer (< 1024px) */}
      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#241612]/15 bg-[#FFF7F0] px-4 pb-5 pt-3 shadow-lg"
        >
          <ul className="flex flex-col gap-2">
            {links.map((item) => (
              <li key={item.href}>
                <a
                  href={resolveSectionHref(item.href)}
                  onClick={handleNavClick}
                  className="flex min-h-[44px] items-center rounded-xl border border-transparent px-3 py-2 text-base font-bold text-[#241612] hover:border-[#241612]/20 hover:bg-[#F3E7C9]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B122B]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 pt-3 border-t border-[#241612]/15">
            <a
              href={resolveSectionHref(BRAND.primaryCta.href)}
              onClick={handleNavClick}
              className="flex min-h-[44px] w-full items-center justify-center rounded-full border-2 border-[#241612] bg-[#F7D131] px-5 py-2.5 text-sm font-extrabold text-[#241612] shadow-[2px_3px_0_#241612] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B122B]"
            >
              {BRAND.primaryCta.label}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

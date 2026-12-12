"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/config/brand";
import type { NavbarProps } from "@/types/components";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { TactileButton } from "@/components/ui/TactileButton";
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
    setMobileOpen((prev) => !prev);
  };

  const handleNavClick = () => {
    playTactileSound("tap");
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#4A0F3D]/15 bg-[#FFF7F0]/95 text-[#24101E] backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#24101E] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#FFF7F0] focus:outline-2 focus:outline-offset-2 focus:outline-[#F6D32A]"
      >
        {BRAND.skipLinkLabel}
      </a>

      <nav
        aria-label={BRAND.navAriaLabel}
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8"
      >
        <a
          href="#top"
          aria-label={BRAND.name}
          onClick={() => playTactileSound("tap")}
          className="inline-flex items-center rounded-md px-1 py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A0F3D]"
        >
          <StickerBadge variant="logo" size="xs" decorative />
        </a>

        {/* Desktop navigation (>= 1024px) */}
        <div className="hidden lg:flex lg:items-center lg:gap-8">
          <ul className="flex items-center gap-6">
            {links.map((item) => (
              <li key={item.href}>
                <a
                  href={resolveSectionHref(item.href)}
                  onClick={() => playTactileSound("tap")}
                  className="rounded-md px-2 py-1.5 text-sm font-bold text-[#24101E] transition-colors hover:text-[#681856] hover:underline hover:decoration-2 hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A0F3D]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <TactileButton
            variant="torn-sticker"
            href={resolveSectionHref(BRAND.primaryCta.href)}
            size="sm"
            serration="sides"
            tiltDeg={-1.5}
          >
            {BRAND.primaryCta.label}
          </TactileButton>
        </div>

        {/* Mobile / Tablet serrated torn-sticker trigger (< 1024px) */}
        <TactileButton
          variant="torn-sticker"
          buttonRef={toggleButtonRef}
          serration="bottom"
          size="sm"
          tiltDeg={-2}
          soundKind="peel"
          onClick={handleToggleMobile}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={
            mobileOpen ? BRAND.mobileMenuCloseAriaLabel : BRAND.mobileMenuAriaLabel
          }
          className="lg:hidden min-w-[88px]"
        >
          {mobileOpen ? (
            <>
              <X className="h-3.5 w-3.5" aria-hidden="true" focusable="false" />
              <span>{BRAND.mobileMenuCloseLabel}</span>
            </>
          ) : (
            <span>{BRAND.mobileMenuLabel}</span>
          )}
        </TactileButton>
      </nav>

      {/* Mobile / Tablet drawer (< 1024px) */}
      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#4A0F3D]/15 bg-[#FFF7F0] px-4 pb-5 pt-3 shadow-lg"
        >
          <ul className="flex flex-col gap-2">
            {links.map((item) => (
              <li key={item.href}>
                <a
                  href={resolveSectionHref(item.href)}
                  onClick={handleNavClick}
                  className="flex min-h-[44px] items-center rounded-xl border border-transparent px-3 py-2 text-base font-bold text-[#24101E] hover:border-[#4A0F3D]/20 hover:bg-[#FFF9D0]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A0F3D]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-[#4A0F3D]/15 pt-3">
            <a
              href={resolveSectionHref(BRAND.primaryCta.href)}
              onClick={handleNavClick}
              className="flex min-h-[44px] w-full items-center justify-center rounded-full border-2 border-[#24101E] bg-[#F6D32A] px-5 py-2.5 text-sm font-extrabold text-[#24101E] shadow-[2px_3px_0_#24101E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A0F3D]"
            >
              {BRAND.primaryCta.label}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

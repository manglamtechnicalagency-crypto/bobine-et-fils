import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BRAND, PALETTE, TRADE_CONTACT } from "@/config/brand";

export const metadata: Metadata = {
  title: `Accessibility — ${BRAND.name}`,
  description:
    "WCAG 2.1 AA commitment, keyboard navigation, reduced-motion controls, and accessibility barrier reporting for Bobine & Fils.",
};

export default function AccessibilityPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-screen paper-grain py-12 sm:py-16 pb-28"
      style={{
        backgroundColor: "var(--bg-pink, #F8C8DC)",
        color: "var(--ink-kraft, #241612)",
      }}
    >
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-[#241612] bg-[#FFF7F0] px-5 py-2 font-body text-sm font-extrabold text-[#241612] shadow-[3px_4px_0_#241612] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B122B]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" focusable="false" />
            <span>Back to home</span>
          </Link>
        </div>

        <article
          className="relative rounded-[2rem] border-2 border-[#241612] p-6 sm:p-10 shadow-[6px_7px_0_#241612]"
          style={{
            backgroundColor: "var(--ink-cream, #FFF7F0)",
            color: "var(--ink-kraft, #241612)",
          }}
        >
          <span
            aria-hidden="true"
            className="tape-strip-translucent pointer-events-none absolute -top-3 left-1/2 h-6 w-28 -translate-x-1/2 rotate-1 rounded-[2px]"
          />

          <p
            className="font-body text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em]"
            style={{ color: PALETTE.bgPlum }}
          >
            BOBINE &amp; FILS • INCLUSIVE CRAFT
          </p>
          <h1
            className="mt-2 font-display uppercase text-4xl sm:text-6xl leading-[0.95] tracking-tight"
            style={{ color: PALETTE.bgPlum }}
          >
            ACCESSIBILITY
          </h1>
          <p className="mt-4 font-body text-base sm:text-lg font-medium leading-relaxed text-[#241612]">
            Bobine &amp; Fils is committed to making our digital studio accessible to
            every craftsperson, buyer, and visitor, targeting{" "}
            <strong>WCAG 2.1 Level AA</strong> conformance across desktop, tablet, and
            mobile devices.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6">
            <section
              aria-labelledby="a11y-wcag"
              className="rounded-2xl border-2 border-[#241612] bg-[#F3E7C9]/60 p-5 sm:p-6"
            >
              <h2
                id="a11y-wcag"
                className="font-display uppercase text-2xl tracking-wide text-[#3B122B]"
              >
                1. WCAG 2.1 AA Commitment
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 font-body text-sm sm:text-base leading-relaxed text-[#241612]">
                <li>
                  All foreground and background color combinations maintain a minimum
                  4.5:1 contrast ratio for body text and 3:1 for large display headings.
                </li>
                <li>
                  Semantic HTML landmarks (header, nav, main, footer) and clear heading
                  levels support screen reader navigation without visual clutter.
                </li>
                <li>
                  Interactive WebGL and physics elements provide accessible HTML/SVG
                  fallbacks and never obscure readable content.
                </li>
              </ul>
            </section>

            <section
              aria-labelledby="a11y-keyboard"
              className="rounded-2xl border-2 border-[#241612] bg-[#FFF7F0] p-5 sm:p-6"
            >
              <h2
                id="a11y-keyboard"
                className="font-display uppercase text-2xl tracking-wide text-[#3B122B]"
              >
                2. Keyboard Navigation
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 font-body text-sm sm:text-base leading-relaxed text-[#241612]">
                <li>
                  <strong>Skip link:</strong> Press{" "}
                  <kbd className="rounded border border-[#241612] bg-[#F3E7C9] px-1.5 py-0.5 text-xs font-bold">
                    Tab
                  </kbd>{" "}
                  from the top of any page to reveal the fixed &ldquo;Skip to main
                  content&rdquo; link targeting{" "}
                  <code className="rounded bg-[#F3E7C9] px-1.5 py-0.5 text-xs">
                    #main-content
                  </code>
                  .
                </li>
                <li>
                  <strong>Product Spotlight tablist:</strong> Use{" "}
                  <kbd className="rounded border border-[#241612] bg-[#F3E7C9] px-1.5 py-0.5 text-xs font-bold">
                    ArrowLeft
                  </kbd>
                  ,{" "}
                  <kbd className="rounded border border-[#241612] bg-[#F3E7C9] px-1.5 py-0.5 text-xs font-bold">
                    ArrowRight
                  </kbd>
                  ,{" "}
                  <kbd className="rounded border border-[#241612] bg-[#F3E7C9] px-1.5 py-0.5 text-xs font-bold">
                    Home
                  </kbd>
                  , and{" "}
                  <kbd className="rounded border border-[#241612] bg-[#F3E7C9] px-1.5 py-0.5 text-xs font-bold">
                    End
                  </kbd>{" "}
                  to switch between the five tape rolls.
                </li>
                <li>
                  <strong>Modals &amp; mobile menu:</strong> Drawers and dialogs trap
                  keyboard focus while open, close on{" "}
                  <kbd className="rounded border border-[#241612] bg-[#F3E7C9] px-1.5 py-0.5 text-xs font-bold">
                    Escape
                  </kbd>
                  , and return focus to the triggering control.
                </li>
              </ul>
            </section>

            <section
              aria-labelledby="a11y-motion"
              className="rounded-2xl border-2 border-[#241612] bg-[#FFF7F0] p-5 sm:p-6"
            >
              <h2
                id="a11y-motion"
                className="font-display uppercase text-2xl tracking-wide text-[#3B122B]"
              >
                3. Reduced-Motion &amp; Audio Controls
              </h2>
              <p className="mt-2 font-body text-sm sm:text-base leading-relaxed text-[#241612]">
                Our interface automatically honors your operating system&apos;s{" "}
                <code className="rounded bg-[#F3E7C9] px-1.5 py-0.5 text-xs sm:text-sm">
                  prefers-reduced-motion
                </code>{" "}
                setting. You can also toggle animations at any time using the floating{" "}
                <strong>MOTION: ON / OFF</strong> control in the bottom bar. Optional
                tactile Web Audio effects start muted by default and can be switched
                via <strong>SOUND: ON / OFF</strong>.
              </p>
            </section>

            <section
              aria-labelledby="a11y-contact"
              className="rounded-2xl border-2 border-[#241612] p-5 sm:p-6"
              style={{
                backgroundColor: "var(--bg-plum, #3B122B)",
                color: "var(--ink-cream, #FFF7F0)",
              }}
            >
              <h2
                id="a11y-contact"
                className="font-display uppercase text-2xl tracking-wide"
                style={{ color: PALETTE.accentYellow }}
              >
                4. Report an Accessibility Barrier
              </h2>
              <p className="mt-2 font-body text-sm sm:text-base leading-relaxed text-[#FFF7F0]">
                If you encounter any barrier while browsing Bobine &amp; Fils or
                consulting our stockist directory, please reach out so we can assist
                and fix the issue promptly:
              </p>
              <p className="mt-3">
                <a
                  href={`mailto:${TRADE_CONTACT.email}?subject=Accessibility%20Feedback%20%E2%80%94%20Bobine%20%26%20Fils`}
                  className="inline-flex min-h-[44px] items-center rounded-full border-2 border-[#241612] bg-[#F7D131] px-5 py-2 font-body text-sm font-extrabold text-[#241612] shadow-[2px_3px_0_#241612] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF7F0]"
                >
                  {TRADE_CONTACT.email}
                </a>
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}

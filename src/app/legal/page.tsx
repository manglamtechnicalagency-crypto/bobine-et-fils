import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BRAND, PALETTE, TRADE_CONTACT } from "@/config/brand";

export const metadata: Metadata = {
  title: `Legal Notice — ${BRAND.name}`,
  description:
    "Publisher details, Cloudflare Pages hosting information, intellectual property, and zero-cookie privacy notice for Bobine & Fils.",
};

export default function LegalPage() {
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
            className="tape-strip-translucent pointer-events-none absolute -top-3 left-1/2 h-6 w-28 -translate-x-1/2 -rotate-1 rounded-[2px]"
          />

          <p
            className="font-body text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em]"
            style={{ color: PALETTE.bgPlum }}
          >
            BOBINE &amp; FILS • LEGAL INFORMATION
          </p>
          <h1
            className="mt-2 font-display uppercase text-4xl sm:text-6xl leading-[0.95] tracking-tight"
            style={{ color: PALETTE.bgPlum }}
          >
            LEGAL NOTICE
          </h1>
          <p className="mt-4 font-body text-base sm:text-lg font-medium leading-relaxed text-[#241612]">
            Regulatory disclosures, hosting architecture, intellectual property rights,
            and privacy commitments for the Bobine &amp; Fils digital showcase.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6">
            <section
              aria-labelledby="legal-publisher"
              className="rounded-2xl border-2 border-[#241612] bg-[#F3E7C9]/60 p-5 sm:p-6"
            >
              <h2
                id="legal-publisher"
                className="font-display uppercase text-2xl tracking-wide text-[#3B122B]"
              >
                1. Publisher Details
              </h2>
              <dl className="mt-3 space-y-2 font-body text-sm sm:text-base text-[#241612]">
                <div>
                  <dt className="inline font-extrabold">Publisher: </dt>
                  <dd className="inline">Bobine &amp; Fils (Independent Adhesive Studio)</dd>
                </div>
                <div>
                  <dt className="inline font-extrabold">Registered Workshop: </dt>
                  <dd className="inline">Workshop No. 04, Croix-Rousse, 69004 Lyon, France</dd>
                </div>
                <div>
                  <dt className="inline font-extrabold">Publication Contact: </dt>
                  <dd className="inline">
                    <a
                      href={`mailto:${TRADE_CONTACT.email}`}
                      className="font-bold text-[#3B122B] underline decoration-2 underline-offset-4 hover:text-[#241612] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B122B]"
                    >
                      {TRADE_CONTACT.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </section>

            <section
              aria-labelledby="legal-hosting"
              className="rounded-2xl border-2 border-[#241612] bg-[#FFF7F0] p-5 sm:p-6"
            >
              <h2
                id="legal-hosting"
                className="font-display uppercase text-2xl tracking-wide text-[#3B122B]"
              >
                2. Hosting Infrastructure
              </h2>
              <p className="mt-2 font-body text-sm sm:text-base leading-relaxed text-[#241612]">
                This website is statically built and hosted on{" "}
                <strong>Cloudflare Pages</strong>, operated by Cloudflare, Inc. (101
                Townsend St, San Francisco, CA 94107, USA), delivering static assets
                over an encrypted HTTPS edge network.
              </p>
            </section>

            <section
              aria-labelledby="legal-ip"
              className="rounded-2xl border-2 border-[#241612] bg-[#FFF7F0] p-5 sm:p-6"
            >
              <h2
                id="legal-ip"
                className="font-display uppercase text-2xl tracking-wide text-[#3B122B]"
              >
                3. Intellectual Property
              </h2>
              <p className="mt-2 font-body text-sm sm:text-base leading-relaxed text-[#241612]">
                All wordmarks (<strong>BOBINE &amp; FILS</strong>), product titles
                (Parcel Tape, Painter&apos;s Tape, Double-Sided, Cloth Gaffer, Desk Tape), tactile
                illustrations, 3D geometries, typography pairings, and editorial copy
                published on this site are the exclusive property of Bobine &amp; Fils.
                Any reproduction or commercial reuse without prior written consent is
                prohibited.
              </p>
            </section>

            <section
              aria-labelledby="legal-privacy"
              className="rounded-2xl border-2 border-[#241612] p-5 sm:p-6"
              style={{
                backgroundColor: "var(--bg-plum, #3B122B)",
                color: "var(--ink-cream, #FFF7F0)",
              }}
            >
              <h2
                id="legal-privacy"
                className="font-display uppercase text-2xl tracking-wide"
                style={{ color: PALETTE.accentYellow }}
              >
                4. Privacy &amp; Zero-Cookie Notice
              </h2>
              <p className="mt-2 font-body text-sm sm:text-base leading-relaxed text-[#FFF7F0]">
                Bobine &amp; Fils respects your privacy by design: this site uses{" "}
                <strong>zero tracking cookies</strong>, zero advertising pixels, and
                zero third-party behavioral analytics.
              </p>
              <p className="mt-3 font-body text-sm sm:text-base leading-relaxed text-[#FFF7F0]">
                Browser storage is strictly limited to local UI functionality:{" "}
                <code className="rounded bg-[#241612] px-1.5 py-0.5 text-xs sm:text-sm text-[#F7D131]">
                  sessionStorage
                </code>{" "}
                only for remembering preloader state and session preferences during your
                visit, and optional local storage when you explicitly toggle reduced
                motion in the accessibility bar. No personal data is collected or sold.
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}

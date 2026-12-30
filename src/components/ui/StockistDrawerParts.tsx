import type { RefObject } from "react";
import { Clock, ExternalLink, Mail, MapPin } from "lucide-react";
import { PALETTE, SKU_RECORD, TRADE_CONTACT } from "@/config/brand";
import type { StockistItem, TactileSoundKind } from "@/types/brand";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { TactileButton } from "@/components/ui/TactileButton";

export function StockistCard({ stockist }: { stockist: StockistItem }) {
  return (
    <article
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
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" focusable="false" />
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
        {(stockist.availableSkus ?? stockist.skusCarried).map((skuKey) => {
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
        })}
      </ul>
    </article>
  );
}

export function TradeInquiriesPanel({
  tradeSectionRef,
  tradeLinkRef,
  tradeMailtoHref,
  onPlaySound,
}: {
  tradeSectionRef: RefObject<HTMLDivElement | null>;
  tradeLinkRef: RefObject<HTMLAnchorElement | null>;
  tradeMailtoHref: string;
  onPlaySound: (kind: TactileSoundKind) => void;
}) {
  return (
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
          onClick={() => onPlaySound("peel")}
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
  );
}

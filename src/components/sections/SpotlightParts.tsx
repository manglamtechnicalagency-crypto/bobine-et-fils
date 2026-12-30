import Image from "next/image";
import { PALETTE, SPOTLIGHT_UI } from "@/config/brand";
import type { SkuItem } from "@/types/brand";
import { TactileButton } from "@/components/ui/TactileButton";
import { TapedCard } from "@/components/ui/TapedCard";

export function SpotlightLifestyleCard({
  card,
  photo,
  sku,
  dataScroll,
  className,
}: {
  card: SkuItem["cards"][number];
  photo: (typeof SPOTLIGHT_UI.lifestyleImages)[number];
  sku: SkuItem;
  dataScroll: string;
  className: string;
}) {
  return (
    <div data-scroll={dataScroll} className={className}>
      <TapedCard tiltDeg={card.tiltDeg} tapePosition="corners">
        <div className="overflow-hidden rounded-xl border-2 border-[#241612] bg-[#F3E7C9]">
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(max-width: 1024px) 100vw, 280px"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
        <div className="mt-3.5">
          <span
            style={{
              backgroundColor: sku.accentColor,
              color: sku.badgeInk,
            }}
            className="inline-block rounded-full border-2 border-[#241612] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider"
          >
            {SPOTLIGHT_UI.cardVariantLabels[card.variant]}
          </span>
          <h3 className="mt-2.5 font-body text-sm sm:text-base font-extrabold uppercase tracking-wide text-[#24101E]">
            {card.title}
          </h3>
          <p className="mt-1 font-body text-sm leading-[1.45] text-[#24101E]">
            {card.caption}
          </p>
        </div>
      </TapedCard>
    </div>
  );
}

export function SpotlightDatasheet({
  sku,
  onOpenStockists,
}: {
  sku: SkuItem;
  onOpenStockists: () => void;
}) {
  return (
    <div
      id={`spotlight-details-${sku.id}`}
      style={{
        backgroundColor: PALETTE.inkCream,
        color: PALETTE.inkKraft,
      }}
      className="mt-8 rounded-2xl border-2 border-[#241612] p-6 sm:p-8 shadow-[5px_6px_0_#241612]"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-body text-xs font-extrabold uppercase tracking-widest text-[#4A0F3D]">
            {SPOTLIGHT_UI.datasheetHeading}
          </p>
          <h3 className="mt-1 font-display uppercase text-2xl sm:text-3xl text-[#24101E]">
            {sku.name} — {sku.subtitle}
          </h3>
        </div>
        <TactileButton
          variant="yellow"
          size="md"
          soundKind="tap"
          aria-haspopup="dialog"
          onClick={onOpenStockists}
        >
          {SPOTLIGHT_UI.datasheetActionLabel}
        </TactileButton>
      </div>

      <p className="mt-4 font-body text-sm sm:text-base leading-[1.45] text-[#24101E]">
        {sku.description}
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {sku.cards.map((card) => (
          <div
            key={card.id}
            className="rounded-xl border-2 border-[#241612] bg-[#F3E7C9]/65 p-4"
          >
            <p className="font-body text-xs font-extrabold uppercase tracking-wider text-[#24101E]">
              {card.title}
            </p>
            <p className="mt-1 font-body text-sm leading-[1.45] text-[#24101E]">
              {card.caption}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SpotlightSpecsStrip({ sku }: { sku: SkuItem }) {
  return (
    <div className="mt-10">
      <h3 className="sr-only" style={{ color: sku.spotlightInk }}>
        {SPOTLIGHT_UI.specsTitle}
      </h3>
      <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {(
          Object.keys(SPOTLIGHT_UI.specLabels) as Array<
            keyof typeof SPOTLIGHT_UI.specLabels
          >
        ).map((key) => (
          <div
            key={key}
            data-scroll="spotlight-spec"
            style={{
              backgroundColor: PALETTE.inkCream,
              color: PALETTE.inkKraft,
            }}
            className="rounded-2xl border-2 border-[#241612] p-4 shadow-[3px_4px_0_#241612]"
          >
            <dt className="font-body text-xs font-extrabold uppercase tracking-wider text-[#4A0F3D]">
              {SPOTLIGHT_UI.specLabels[key]}
            </dt>
            <dd className="mt-1 font-body text-sm sm:text-base font-extrabold text-[#24101E]">
              {sku.specs[key]}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

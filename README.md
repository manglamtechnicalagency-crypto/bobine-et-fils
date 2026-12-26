<h1 align="center">BOBINE & FILS</h1>
<p align="center"><strong>WE'RE HERE TO HOLD FAST.</strong></p>
<p align="center">A tactile, interactive product showcase for professional and creative adhesive tapes.</p>

<p align="center">
  <img src="public/images/desk-lemon-print.webp" alt="Creative studio print and masking tape" width="29%">
  <img src="public/images/closing-rainbow-portrait.webp" alt="Bobine & Fils five-colour tape collection" width="35%">
  <img src="public/images/spotlight-craft-right.webp" alt="Craft workspace with tape rolls" width="29%">
</p>

<p align="center">Next.js · Three.js · React Three Fiber · GSAP · Matter.js</p>

---

## Project overview

Bobine & Fils is a tactile product-marketing website concept developed by [Manglam Technical Agency](https://manglamtechnicalagency.com/). It translates the physical character of adhesive tape into a digital brand experience: serrated sticker shapes, layered paper textures, wound-roll graphics, oversized type and a vivid colour system.

The application combines a WebGL hero, animated editorial sections, a five-product catalogue, use-case discovery and a physics-driven footer. Rather than a checkout-oriented store, it demonstrates how a product manufacturer could present a range and guide visitors toward stockist or trade enquiries.

> **Project scope:** This is a digital showcase concept. Catalogue specifications, retail listings, store hours and contact details must be verified with the actual business before using the site commercially. The project does not implement live stock, online payment or order fulfilment.

## Key experiences

| Feature | Implementation |
| --- | --- |
| Cinematic WebGL hero | Procedural tape-roll geometry and scroll-linked presentation with a visual fallback. |
| Tactile visual identity | Paper grain, extruded typography, serrated stickers, torn buttons and taped editorial cards. |
| Product spotlight | Five selectable product variants with distinct palettes, specifications and supporting visuals. |
| Use-case discovery | Four expandable panels: To Create, To Repair, To Protect and To Mount. |
| Interactive footer | Matter.js tape-roll physics with selectable products and decorative fallback. |
| Retail discovery | Stockist drawer, city filtering, map directions and a trade email link. |
| Motion preferences | Motion toggle, reduced-motion alternatives, off-screen pauses and keyboard focus handling. |
| Supporting pages | Dedicated legal notice and accessibility information routes. |

## Product range

| Product | Primary use | Format |
| --- | --- | --- |
| Parcel Tape | Packaging and heavy hold | 48 mm × 50 m |
| Painter's Tape | Clean-edge masking and craft | 38 mm × 50 m |
| Double-Sided | Invisible mounting | 25 mm × 25 m |
| Cloth Gaffer | High-tensile repair | 50 mm × 25 m |
| Desk Tape | Studio and everyday use | 19 mm × 33 m |

The source of truth for the brand, palette, five SKUs, editorial assets, use cases and example stockists is [`src/config/brand.ts`](src/config/brand.ts).

<p align="center">
  <img src="public/images/usecase-create.webp" alt="Create with masking tape" width="23%">
  <img src="public/images/usecase-repair.webp" alt="Repair with gaffer tape" width="23%">
  <img src="public/images/usecase-protect.webp" alt="Protect packaging with parcel tape" width="23%">
  <img src="public/images/usecase-mount.webp" alt="Mount a print with double-sided tape" width="23%">
</p>

## Technology stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15.2, React 19, App Router |
| Language | TypeScript |
| Styling | Tailwind CSS 4, custom tactile styling, Anton and Plus Jakarta Sans |
| 3D | Three.js, React Three Fiber and Drei |
| Motion | GSAP and custom scroll choreography |
| Physics | Matter.js |
| Artwork | Local WebP editorial images, procedural SVG roll graphics |
| Quality checks | TypeScript, ESLint, existing browser-audit reports |
| Deployment | Next.js static export, Cloudflare Pages / static-assets configuration |

The hero and footer effects load on the client using dynamic imports. Both provide fallback illustrations. The project's motion system includes reduced-motion state and off-screen lifecycle handling, while the stockist drawer includes keyboard navigation, Escape dismissal and focus restoration.

## Getting started

Use Node.js 22 LTS or another supported Node.js release and npm.

```bash
git clone https://github.com/manglamtechnicalagency-crypto/bobine-et-fils.git
cd bobine-et-fils
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run typecheck` | Run TypeScript checks. |
| `npm run lint` | Run the configured Next.js lint command. |
| `npm run build` | Generate static site output in `out/`. |

The current Next.js configuration uses static export. To preview the built site:

```bash
npm run build
npx --yes serve out -l 4173
```

Use a static HTTP server for exported files rather than relying on `next start`.

## Repository structure

```text
bobine-et-fils/
├── src/
│   ├── app/
│   │   ├── page.tsx                   # Main landing route
│   │   ├── layout.tsx                 # Layout, fonts and providers
│   │   ├── legal/                     # Example legal notice
│   │   └── accessibility/             # Accessibility information
│   ├── components/
│   │   ├── HomePageClient.tsx         # Landing experience coordination
│   │   ├── sections/                  # Hero, collage, spotlight, use cases, footer
│   │   ├── layout/                    # Navigation and interaction providers
│   │   ├── motion/                    # Preloader, marquee, scroll and text reveals
│   │   ├── webgl/HeroTapeScene.tsx      # 3D tape presentation
│   │   ├── physics/FooterPhysicsStage.tsx
│   │   └── ui/                        # Roll graphics, stickers, stockist drawer
│   ├── config/brand.ts                # Brand and catalogue definitions
│   ├── styles/                       # Tactile visual effects
│   └── types/                        # Shared brand types
├── public/images/                    # Nine local editorial WebP images
├── AUDIT_REPORT.md
├── AUDIT_REPORT_V2.md
├── VISUAL_PARITY_AUDIT.md
├── next.config.ts
└── wrangler.jsonc
```

## Quality assurance

The repository includes historical QA evidence in:

- [Audit report](AUDIT_REPORT.md)
- [Remediation audit](AUDIT_REPORT_V2.md)
- [Visual parity and regression audit](VISUAL_PARITY_AUDIT.md)

The remediation report records passing TypeScript, lint and static build gates, successful image loading, responsive checks at 375, 768 and 1440 pixels, accessible drawer behavior and reduced-motion/off-screen animation tests. These are previous audit findings, not a new certification or guarantee of current behavior on every device.

Before releasing changes:

```bash
npm run typecheck
npm run lint
npm run build
```

Then verify the built home page, legal/accessibility routes, motion toggle, all five spotlight tabs, four use-case panels, the stockist/trade drawer, Maps destinations and mobile navigation. Recheck visual fallbacks and actual-device GPU behavior. The source tree does not currently include the historical CDP audit scripts as a standalone automated test suite.

## Deployment

Deploy the static `out/` directory to the intended Cloudflare Pages project, or use the supplied Wrangler static-assets configuration for an appropriate Workers deployment. Confirm the target project and branch before publishing.

Use an isolated preview for reviewing navigation, image loading, mobile interaction, static route handling, accessible keyboard behavior and content accuracy. Business identity, catalogue performance claims, stockist contact details and legal disclosures must be verified before a real commercial launch.

## Developed by

**Manglam Technical Agency**

[Agency website](https://manglamtechnicalagency.com/)

Review image, font and dependency rights before redistribution. Existing repository visibility and ownership terms remain unchanged.

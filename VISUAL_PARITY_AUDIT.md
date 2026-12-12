# Visual Parity & Regression Audit — `feat/visual-fidelity-parity`

**Verdict:** **PASS** (`0 P0 / 0 P1 / 0 P2`)  
**Scope:** Static source (`src/`), production export (`out/`), TypeScript/ESLint gates, and live Headless Chrome DOM/layout verification at `375px`, `768px`, and `1440px` against `./out`.

---

## Summary Scorecard

| Check | Status | Defect Count |
| --- | --- | --- |
| Build gates (`npm run typecheck`, `npm run lint`) | **PASS** | `0` |
| 1. Exact hex palette, grain & extruded type tokens | **PASS** | `0` |
| 2. Two-part serrated `BrandStickerLogo` placements & roll cores | **PASS** | `0` |
| 3. All 5 SKUs, wound-roll graphics, SVG a11y attrs, `FOOTER_PHYSICS_SKUS` | **PASS** | `0` |
| 4. `MaskingTapeStrip` placement & non-overlap (`375px` / `768px` / `1440px`) | **PASS** | `0` |
| 5. P0–P2 regressions (drawers, routes, links, skip/nav, title/h1, 4 accordions, WCAG AA, motion/perf) | **PASS** | `0` |

**Final Defect Tally:** `0 P0 / 0 P1 / 0 P2`

---

## Tooling & Live Verification Evidence

- **`npm run typecheck`**: exited `0` (`tsc --noEmit`).
- **`npm run lint`**: exited `0` (`✔ No ESLint warnings or errors`).
- **Static export (`out/`) freshness**:
  - `out/index.html` (`163,704` bytes), `out/legal.html` (`26,397` bytes), `out/accessibility.html` (`28,520` bytes) rebuilt at `2026-12-12 21:23:58`.
- **Live static server + Headless Chrome CDP (`127.0.0.1`, viewports `375×900`, `768×900`, `1440×900`)**:
  - Zero horizontal overflow at all 3 viewports:
    - `375px`: `scrollWidth: 375`, `innerWidth: 375`, `docOverflow: false`
    - `768px`: `scrollWidth: 753`, `innerWidth: 768`, `docOverflow: false`
    - `1440px`: `scrollWidth: 1425`, `innerWidth: 1440`, `docOverflow: false`
  - `/`, `/legal`, and `/accessibility` all returned HTTP `200` with `0` missing decorative SVG attributes (`43/43` on `/`, `3/3` on `/legal`, `3/3` on `/accessibility` carry both `aria-hidden="true"` and `focusable="false"`).

---

## 1. Exact Hex Palette, Paper Grain & Extruded Typography — **PASS**

| Token / Class | Expected | Source & Computed Evidence |
| --- | --- | --- |
| `--bg-pink` | `#F58EC9` | `src/app/globals.css:5` (`#f58ec9`), `src/config/brand.ts:14` (`#F58EC9`); live computed `--bg-pink: #f58ec9`. Applied on `HeroSection` (`src/components/sections/HeroSection.tsx:18`), `UseCaseSection` (`src/components/sections/UseCaseSection.tsx:24`), `ClosingBannerSection` (`src/components/sections/ClosingBannerSection.tsx:28`), `FooterSection` (`src/components/sections/FooterSection.tsx:120,129,183,200,219,237`), `CurvedMarquee` (`src/components/motion/CurvedMarquee.tsx:226`), `LegalPage` (`src/app/legal/page.tsx:19`), `AccessibilityPage` (`src/app/accessibility/page.tsx:19`). |
| `--bg-plum` | `#681856` | `src/app/globals.css:6` (`#681856`), `src/config/brand.ts:15` (`#681856`); live `--bg-plum: #681856`. Applied on `DeskCollageSection` (`src/components/sections/DeskCollageSection.tsx:22`), `ClosingBannerSection` (`src/components/sections/ClosingBannerSection.tsx:87,112`), `FooterSection` (`src/components/sections/FooterSection.tsx:117`), `Desk Tape` spotlight (`src/config/brand.ts:239`), `BrandStickerLogo` (`src/components/ui/BrandStickerLogo.tsx:63`). |
| `--bg-plum-deep` | `#4A0F3D` | `src/app/globals.css:7` (`#4a0f3d`), `src/config/brand.ts:16` (`#4A0F3D`); live `--bg-plum-deep: #4a0f3d`. Applied on `Navbar` (`src/components/layout/Navbar.tsx:48,64,77,133,144`), `TornStickerButton` (`src/components/ui/TornStickerButton.tsx:50,61`), `SpotlightSection` display stroke (`src/components/sections/SpotlightSection.tsx:64`), `TapeRollGraphic` (`src/components/ui/TapeRollGraphic.tsx:219,262,314,466,484,505`). |
| `--bg-orange` | `#F5731B` | `src/app/globals.css:8` (`#f5731b`), `src/config/brand.ts:17` (`#F5731B`); live `--bg-orange: #f5731b`. Applied on `Painter's Tape` spotlight (`src/config/brand.ts:121`, live `rgb(245, 115, 27)`). |
| `--bg-kraft` | `#D4A373` | `src/app/globals.css:9` (`#d4a373`), `src/config/brand.ts:18` (`#D4A373`); live `--bg-kraft: #d4a373`. Applied on `DeskCollageSection` kraft box (`src/components/sections/DeskCollageSection.tsx:151`) and `coreColor` across all 5 SKUs (`src/config/brand.ts:80,119,159,198,237`). |
| `--ink-kraft` | `#24101E` | `src/app/globals.css:10` (`#24101e`), `src/config/brand.ts:19` (`#24101E`); live `--ink-kraft: #24101e`. Applied on body (`src/app/globals.css:33`), kraft box (`src/components/sections/DeskCollageSection.tsx:152,180`), sticky note (`src/components/sections/DeskCollageSection.tsx:66,83,86`), receipt (`src/components/sections/DeskCollageSection.tsx:109,113,116`), `TactileButton`, `SpotlightSection`, `ClosingBannerSection`, `Navbar`. |
| `--sticky-yellow` | `#F6DF34` | `src/app/globals.css:11` (`#f6df34`), `src/config/brand.ts:21` (`#F6DF34`); live `--sticky-yellow: #f6df34`. Applied on `DeskCollageSection` sticky note (`src/components/sections/DeskCollageSection.tsx:65`). |
| `--display-yellow` | `#E8ED28` | `src/app/globals.css:12` (`#e8ed28`), `src/config/brand.ts:22` (`#E8ED28`); live `--display-yellow: #e8ed28`. Applied on `Painter's Tape` and `Desk Tape` headings (`src/config/brand.ts:123,241`, `src/components/sections/SpotlightSection.tsx:59-68`), live `rgb(232, 237, 40)` with `3px rgb(74, 15, 61)` stroke. |
| `--tape-translucent` | `rgba(255, 249, 208, 0.72)` | `src/app/globals.css:13`, `src/config/brand.ts:23`, `src/styles/tactile.css:124`, `src/components/ui/MaskingTapeStrip.tsx:25`, `src/components/webgl/HeroTapeScene.tsx:524`, `src/components/ui/HeroTapeFallback.tsx:49`. |
| `.paper-grain` / `.paper-grain-overlay` | SVG noise overlay | `src/styles/tactile.css:3-21` (`feTurbulence`, `opacity: 0.055`, `mix-blend-mode: multiply`). Applied across all 6 landing sections (`HeroSection.tsx:17`, `DeskCollageSection.tsx:21`, `SpotlightSection.tsx:73`, `UseCaseSection.tsx:23`, `ClosingBannerSection.tsx:27`, `FooterSection.tsx:116`) plus `legal/page.tsx:17` and `accessibility/page.tsx:17`. |
| `.type-extruded` | Layered plum drop shadow | `src/app/globals.css:51-55` (`0 4px 0 rgba(52, 8, 42, 0.38), 0 8px 0 rgba(52, 8, 42, 0.14)`). Applied on `HeroSection.tsx:35`, `DeskCollageSection.tsx:52`, `SpotlightSection.tsx:164`, `UseCaseSection.tsx:35,87`, `ClosingBannerSection.tsx:125`, `FooterSection.tsx:163`. |

---

## 2. Two-Part Serrated `BrandStickerLogo` — **PASS**

- **Definition:** `src/components/ui/BrandStickerLogo.tsx:41-94` renders primary serrated sticker `BOBINE` (`#681856`, `rotate(-3.5deg)`, `.tape-sticker-serrated-sides` at lines 55–69) + overlapping secondary tab `& FILS` (`#F58220`, `rotate(2deg)`, `.tape-sticker-serrated-sides` with `#4A0F3D` outline shadow at lines 74–90).
- **Verified Call Sites:**
  1. `Navbar`: `src/components/layout/Navbar.tsx:66` (`<BrandStickerLogo size="xs" decorative />`)
  2. `PreloaderCurtain`: `src/components/motion/PreloaderCurtain.tsx:163` (`<BrandStickerLogo size="lg" decorative />`)
  3. `HeroSection`: `src/components/sections/HeroSection.tsx:30` (`<BrandStickerLogo size="md" decorative />`)
  4. `FooterSection`: `src/components/sections/FooterSection.tsx:157` (`<BrandStickerLogo size="lg" decorative className="-rotate-2 origin-center" />`)
  5. **All 5 Tape Roll Cores:**
     - `TapeRollGraphic` SVG (`src/components/ui/TapeRollGraphic.tsx:183-238`): miniature `BOBINE` (`#681856`, `rotate(-3.5)`) + `& FILS` (`#F58220`, `rotate(2)`). Verified in live DOM across all `19` rendered `<svg viewBox="0 0 200 200">` instances (`allSvgCoreBobine: true`).
     - `drawTapeRollSprite` Canvas (`src/components/ui/TapeRollGraphic.tsx:442-475`): `BOBINE` (`#681856`, `-3.5deg`) + `& FILS` (`#F58220`, `+2deg`) used by `FooterPhysicsStage`.
     - `HeroTapeScene` 3D core (`src/components/webgl/HeroTapeScene.tsx:163-202`): `createCardboardCoreTexture` stamps `BOBINE` (`#681856`, `-0.06rad`) + `& FILS` (`#F58220`, `+0.035rad`).

---

## 3. All 5 SKUs, Wound-Roll Graphics, SVG Accessibility & `FOOTER_PHYSICS_SKUS` — **PASS**

- **5 SKUs & Exact Colors (`src/config/brand.ts:72-278`) + Live Spotlight Verification:**

| SKU | `accentColor` | `spotlightBg` | Live Outer Band `fill` | Live Section `backgroundColor` |
| --- | --- | --- | --- | --- |
| `Parcel Tape` | `#C9E928` (`brand.ts:79`) | `#1B5E3A` (`brand.ts:82`) | `#C9E928` | `rgb(27, 94, 58)` |
| `Painter's Tape` | `#F6D32A` (`brand.ts:118`) | `#F5731B` (`brand.ts:121`) | `#F6D32A` | `rgb(245, 115, 27)` |
| `Double-Sided` | `#48C2F4` (`brand.ts:158`) | `#2146B5` (`brand.ts:161`) | `#48C2F4` | `rgb(33, 70, 181)` |
| `Cloth Gaffer` | `#5A82F2` (`brand.ts:197`) | `#273A8C` (`brand.ts:200`) | `#5A82F2` | `rgb(39, 58, 140)` |
| `Desk Tape` | `#F47829` (`brand.ts:236`) | `#681856` (`brand.ts:239`) | `#F47829` | `rgb(104, 24, 86)` |

- **Wound-Roll Graphics:** `TapeRollGraphic` (`src/components/ui/TapeRollGraphic.tsx:85-324`) and `drawTapeRollSprite` (`lines 374-511`) render outer wound band (`r=86`), 7 concentric wound-layer strokes (`WOUND_RING_RADII = [82, 78, 74, 70, 66, 62, 58]`), specular highlight arcs, peel-tab seam, kraft core bevel (`r=55`), cream core liner (`r=49.5`), miniature `BOBINE & FILS` badge, stacked SKU title, center hole, and `coreSpec`. All 5 SKUs render simultaneously in `ClosingBannerSection` (`src/components/sections/ClosingBannerSection.tsx:59-75`).
- **`FOOTER_PHYSICS_SKUS`:** `src/config/brand.ts:280-285` defines 4 rolls (`gaffer`, `doubleSided`, `desk`, `painter`), consumed by `FooterPhysicsStage` (`src/components/physics/FooterPhysicsStage.tsx:100`) and `FooterPhysicsFallback` (`src/components/ui/FooterPhysicsFallback.tsx:9`). Verified 4 rolls in live DOM (`footerFallbackButtons: 4`, canvas present at `220px` height).
- **Decorative SVG Attributes (`aria-hidden="true"` + `focusable="false"`):**
  - Verified `43/43` SVGs on `/`, `3/3` on `/legal`, and `3/3` on `/accessibility` carry both `aria-hidden="true"` and `focusable="false"`, including `CurveDivider` (`src/components/layout/CurveDivider.tsx:24-30`), `MotionToggle` (`src/components/layout/MotionToggle.tsx:31,33,55,57`), `Navbar` (`src/components/layout/Navbar.tsx:112`), `LegalPage` (`src/app/legal/page.tsx:29`), `AccessibilityPage` (`src/app/accessibility/page.tsx:29`), `TapeRollGraphic` (`src/components/ui/TapeRollGraphic.tsx:59-60`), `CurvedMarquee` (`src/components/motion/CurvedMarquee.tsx:206-207`), `PreloaderCurtain` (`src/components/motion/PreloaderCurtain.tsx:145-146`), `DeskCollageSection` (`src/components/sections/DeskCollageSection.tsx:220-221,283-284`), `UseCaseSection` (`src/components/sections/UseCaseSection.tsx:111-112,173-174`), `HeroTapeFallback` (`src/components/ui/HeroTapeFallback.tsx:42-43`), `HeroTapeScene` (`src/components/webgl/HeroTapeScene.tsx:517-518`), `ClosingBannerSection` (`src/components/sections/ClosingBannerSection.tsx:147-148,162-163`), `FooterSection` (`src/components/sections/FooterSection.tsx:190-191,207-208,226-227`), and `StockistDrawer` (`src/components/ui/StockistDrawer.tsx:210,304-305,310-311,327-328,391-392`).

---

## 4. `MaskingTapeStrip` Placement & Non-Overlap (`375px`, `768px`, `1440px`) — **PASS**

- **Placements Verified:**
  - `DeskCollageSection` top-center unspool continuation: `src/components/sections/DeskCollageSection.tsx:25-34`
  - `DeskCollageSection` sticky note (`pt-8`, strip `-top-3 left-1/2`): `src/components/sections/DeskCollageSection.tsx:70-75`
  - `DeskCollageSection` kraft box vertical strip (`-mb-5` above `pt-8`/`sm:pt-9` box): `src/components/sections/DeskCollageSection.tsx:141-156`
  - `DeskCollageSection` botanical/workshop card (`pt-8`, strip `-top-3 left-1/2`): `src/components/sections/DeskCollageSection.tsx:195-200`
  - `SpotlightSection` left & right lifestyle cards (`pt-8`, strips `-top-3 left-4` & `-top-3 right-4`): `src/components/sections/SpotlightSection.tsx:188-193,255-260`
  - `UseCaseSection` pinned cards (`pt-8`, strip `-top-3 left-1/2`): `src/components/sections/UseCaseSection.tsx:153-158`
  - `ClosingBannerSection` squircle seam bridge (`hidden md:flex`, centered at `left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30`): `src/components/sections/ClosingBannerSection.tsx:98-107`
- **Live Geometry Check:** Across `375px` (7 visible strips), `768px` (8 visible strips), and `1440px` (8 visible strips), `0` `MaskingTapeStrip` bounding boxes overlapped any interactive target or visible text node once scrolled into view.

---

## 5. P0–P2 Regression Guardrails — **PASS**

- **`StockistDrawer` wiring:**
  - Hero `"Where to buy"` (`src/components/sections/HeroSection.tsx:57-65`): live click -> dialog open `true`.
  - Closing Banner `"Where to buy"` (`src/components/sections/ClosingBannerSection.tsx:139-151`): live click -> dialog open `true`.
  - Footer The House `"Where to Buy"` (`src/config/brand.ts:528`, `src/components/sections/FooterSection.tsx:61-75`): live click -> dialog open `true`.
  - Spotlight datasheet `"Find a stockist"` (`src/components/sections/SpotlightSection.tsx:301-309`): live click after expanding `DISCOVER` -> dialog open `true`.
  - Footer `Stockists` cities (`src/config/brand.ts:515-520`, `src/components/sections/FooterSection.tsx:44-59`): live click on `Lyon — Croix-Rousse` -> dialog open `true`, active tab `"Lyon"`.
  - `Retailers & Trade` (`src/config/brand.ts:535`, `src/components/sections/FooterSection.tsx:77-91`): live click -> dialog open `true`.
- **Routes, Instagram, Copy Parity & `href="#"`:**
  - `out/legal.html` & `out/accessibility.html` exist and serve HTTP `200`.
  - `src/app/legal/page.tsx:127` & `out/legal.html` list all 5 SKUs (`Parcel Tape, Painter's Tape, Double-Sided, Cloth Gaffer, Desk Tape`); `src/app/accessibility/page.tsx:132` & `out/accessibility.html` read `"to switch between the five tape rolls."`.
  - Instagram link (`src/config/brand.ts:537-540`, `src/components/sections/FooterSection.tsx:212-229`) has `href="https://instagram.com/bobineetfils"`, `target="_blank"`, `rel="noopener noreferrer"`; verified in `out/index.html`.
  - Zero `href="#"` across all files in `src/` and `out/index.html`.
- **Skip link, `#top` logo & responsive nav exclusivity:**
  - `src/components/layout/Navbar.tsx:49-54` (`href="#main-content"`) targets `<main id="main-content" tabIndex={-1}>` (`src/components/HomePageClient.tsx:68`, `src/app/legal/page.tsx:14-16`, `src/app/accessibility/page.tsx:14-16`).
  - `src/components/layout/Navbar.tsx:60-67` (`href="#top"`) targets `<div id="top" />` (`src/app/layout.tsx:41`).
  - `hidden lg:flex` (`Navbar.tsx:70`) vs `lg:hidden` (`Navbar.tsx:108,125`) verified live: `375px` (`none` / `flex`), `768px` (`none` / `flex`), `1440px` (`flex` / `none`).
- **`<title>` & `<h1>` parity:**
  - `src/app/layout.tsx:26` (`BRAND.tagline`) renders `<title>WE'RE HERE TO HOLD FAST</title>` in `out/index.html`.
  - `src/components/sections/HeroSection.tsx:24-38` renders `<h1>` `"WE'RE HERE TO HOLD FAST"` with `<BrandStickerLogo size="md" decorative />` (`aria-hidden="true"`).
- **Use-Case 4-panel SSR accordion:**
  - `src/components/sections/UseCaseSection.tsx:50-207` renders `01 TO CREATE`, `02 TO REPAIR`, `03 TO PROTECT`, and `04 TO MOUNT` (`Double-Sided`) in `out/index.html` using `grid-rows-[1fr]` (`1` instance) / `grid-rows-[0fr]` (`3` instances) + `inert={!isExpanded}` (`3` instances).
  - Live toggle on `usecase-trigger-monter` (`04 TO MOUNT`) switches `aria-expanded` from `"false"` to `"true"`, removes `inert`, and clicking `"View product: Double-Sided"` activates the `Double-Sided` Spotlight tab.
- **WCAG 2.1 AA Contrast (Programmatic Verification):**
  - Kraft: `#24101E` on `#D4A373` = **7.95:1** (`>= 4.5:1`)
  - Orange: `#24101E` on `#F5731B` = **6.29:1** (`>= 4.5:1`); `#E8ED28` w/ `3px` `#4A0F3D` stroke on `#F5731B` = **5.15:1** stroke-to-bg & **11.62:1** fill-to-stroke (`>= 3:1` display & `>= 4.5:1`)
  - Pink: `#24101E` on `#F58EC9` = **8.22:1**; `#681856` on `#F58EC9` = **5.18:1**
  - Plum: `#FFF7F0` on `#681856` = **10.69:1**; `#F6D32A` on `#681856` = **7.70:1**; `#F58EC9` on `#681856` = **5.18:1**
  - Sticky Yellow: `#24101E` on `#F6DF34` = **13.29:1**
  - All 5 SKU badges (`#24101E` text): Parcel `#C9E928` (**12.99:1**), Painter `#F6D32A` (**12.22:1**), Double-Sided `#48C2F4` (**8.82:1**), Cloth Gaffer `#5A82F2` (**5.06:1**), Desk Tape `#F47829` (**6.48:1**).
- **Performance & `MOTION: OFF`:**
  - `CurvedMarquee`: `src/components/motion/CurvedMarquee.tsx:169-208` (`aria-hidden="true"`, `focusable="false"`, `IntersectionObserver` pause, `reducedMotion` freeze).
  - `HeroTapeScene`: `src/components/webgl/HeroTapeScene.tsx:440-496` (`IntersectionObserver` pause, `frameloop={isVisible && !reducedMotion ? "always" : "demand"}`).
  - `FooterPhysicsStage`: `src/components/physics/FooterPhysicsStage.tsx:125-143,298-336,520` (bounded `h-[220px]`, `IntersectionObserver`, `Matter.Runner.stop(runner)` on settle, live canvas `220px`).
  - `MOTION: OFF` live toggle: sets `data-reduced-motion="true"`, `scrollHeight` stays `5966px` -> `5966px` (`0px` layout shift), `FooterPhysicsFallback` renders 4 roll buttons inside `h-[220px]`, and `MotionToggle` (`FooterSection.tsx:250` `pb-24 lg:pb-16`) does not overlap footer links (`motionFooterOverlap: false` across `375px`, `768px`, `1440px`).

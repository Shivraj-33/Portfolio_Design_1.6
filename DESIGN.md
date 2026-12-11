# Design System & Architecture Specification

**Project:** Academic Leadership Portfolio — Executive Showcase Template  
**Design Language:** Editorial Academic Broadsheet & Executive Monograph  
**Primary Palette:** Alabaster (`#F4F6F9`), Prussian Indigo (`#12263F`), Warm Copper (`#98522E` / `#B86B43`)

---

## 1. Aesthetic Direction & Design Principles

- **Editorial Broadsheet Restraint**: Structured around architectural 1px hairlines, generous whitespace, sharp rectangular geometry (no rounded pill tags or soft candy cards), and disciplined contrast between light alabaster chapters and deep Prussian indigo executive bands.
- **Unboxed Metadata**: Dates, categories, ISBN/DOI codes, and scholarly indices are rendered as quiet monospaced or typographic text separated by middots (`·`) or em-dashes (`—`), avoiding pill badges or cluttered chips.
- **Single-Elevation Hierarchy**: Containers rely on crisp `1px` hairline borders (`border-[#12263F]/12` or `/15`) and subtle surface brightness steps rather than heavy drop shadows. Shadows are reserved strictly for elevated modals, drawers, and the mobile scroll-to-top action.
- **60 / 30 / 10 Color Distribution**:
  - **60% Neutral Canvas**: Alabaster (`#F4F6F9`) and crisp white/elevated paper surfaces (`#FFFFFF`, `#FAFBFD`).
  - **30% Structural Surfaces & Ink**: Prussian Indigo structural bands (`#12263F`, `#1D3554`), slate metadata (`#556272`), and primary charcoal copy (`#1A202C`).
  - **10% Focal Accent**: Warm Copper (`#98522E` on light surfaces, `#B86B43` for borders/dividers, `#D68D66` on dark indigo surfaces) for kickers, active indicators, pull-quote rules, and interactive hover states.

---

## 2. Color Tokens (`src/index.css`)

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--color-alabaster` | `#F4F6F9` | Primary page canvas background |
| `--color-alabaster-dark` | `#E6ECF2` | Segmented tab tracks, secondary hover backgrounds, image placeholders |
| `--color-surface` | `#FFFFFF` | Primary card, modal toolbar, and document sheet background |
| `--color-surface-elevated` | `#FAFBFD` | Alternating section bands, sub-page banners, secondary cards |
| `--color-prussian` | `#12263F` | Primary brand ink, primary CTA fill, dark leadership/supervision bands, footer background |
| `--color-prussian-mid` | `#1D3554` | Twilight indigo chapter band (`#chapter-leadership`) and designation subheads |
| `--color-prussian-deep` | `#0B1829` | Backdrop scrims, monogram emblem well, dark card inner wells |
| `--color-copper` | `#B86B43` | Architectural hairlines, active underline bars, editorial accents |
| `--color-copper-rich` | `#98522E` | High-contrast kickers on light surfaces, primary hover fill, dropcap initial |
| `--color-copper-bright` | `#D68D66` | Kickers, links, and active accents on dark Prussian Indigo surfaces |
| `--color-ink` | `#1A202C` | Primary body copy |
| `--color-slate-ink` | `#556272` | Secondary copy, captions, muted metadata |
| *(Semantic Error)* | `#9F2B2B` | Form validation alerts and PDF export error banners |

---

## 3. Typography & Hierarchy

### Font Pairing (2 + 1 System)
1. **Display & Editorial Serif (`--font-serif`)**: `Cormorant Garamond` (weights `500`, `600`, `700`; italic `400`, `600`)
   - Applied to `h1`, `h2`, `h3`, `.font-editorial`, pull-quotes, monogram mark, and editorial dropcaps (`.editorial-dropcap::first-letter` at `3.35rem` in `#98522E`).
   - Uses `text-wrap: balance` on headings to prevent single-word trailing orphans.
2. **Body & UI Sans (`--font-sans`)**: `DM Sans` (weights `400`, `500`, `600`, `700`)
   - Applied to navigation, body paragraphs (`15px–16px`, `leading-relaxed`), buttons, and form inputs.
3. **Data & Citations Mono (`--font-mono`)**: `IBM Plex Mono` (weights `400`, `500`)
   - Applied to chapter indices (`01 · Biography`), years, ISBN/DOI identifiers, certificate registry codes, and counters paired with `tabular-nums` (`font-variant-numeric: tabular-nums`).

### Type Scale
- **Hero Display (`h1`)**: `text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.04] tracking-tight`
- **Page Banner (`h1`)**: `text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.08]`
- **Section Heading (`h2`)**: `text-3xl sm:text-4xl`
- **Card / Timeline Heading (`h3`)**: `text-xl sm:text-2xl`
- **Micro Kicker**: `text-[11px]` or `text-xs font-medium tracking-[0.14em–0.18em] uppercase`

---

## 4. Layout & Spatial Architecture

### Container System
- **Home Broadsheet & Hero**: `max-w-[1320px]` (`px-5 sm:px-8 lg:px-12`)
- **Sub-Pages, Header & Footer**: `max-w-[1280px]` (`px-5 sm:px-8 lg:px-12`)

### Persistent Shell (`MainLayout`)
1. **Top Navigation (`SiteHeader`)**: Sticky 64px (`h-16`) three-zone header:
   - *Left*: Monogram square (`AS`) + Serif wordmark.
   - *Center (Desktop `lg+`)*: 5 concise single-line links (`Home`, `About`, `Journey`, `Research`, `Publications`) + `More` drawer trigger.
   - *Right*: Primary `Contact` CTA button (`lg+`) or mobile menu trigger (`< lg`).
   - *Slide-Out Directory Drawer*: Full 9-page index with route summaries + `Preview & Download CV` trigger.
2. **Reading Progress Bar (`ReadingProgress`)**: Fixed `2px` top hairline below the header (`top-16`) with a Prussian-to-Copper linear gradient driven by spring-smoothed scroll progress.
3. **Next Chapter Banner (`NextChapterNav`)**: Displayed at the bottom of every sub-page (`/about` through `/contact`), linking sequentially to the next chapter.
4. **Footer (`SiteFooter`)**: Prussian Indigo (`#12263F`) 12-column grid (Identity + CV CTA, 2-column Quick Navigation, Institutional Coordinates) and a bottom attribution bar containing copyright, **Designed By Incubation Center** (external link opening in a new tab), and `(Sample Portfolio Template). All illustrative content.`
5. **Mobile Up-Scroll (`MobileScrollToTop`)**: Fixed `44px × 44px` (`h-11 w-11`) Prussian Indigo button with copper hairline border in the bottom-right (`bottom-5 right-5`), visible only below `lg` after scrolling `> 320px`.

### Homepage Broadsheet Pattern (`Home`)
- **Hero Split (`HeroSection`)**: 12-column grid (`7` editorial left / `5` layered portrait right with Prussian Indigo backing block and Copper offset hairline frame).
- **KPI Strip (`ProfileHighlights`)**: Full-width 4-column (`lg:grid-cols-4`) metric row directly below the hero with vertical hairline dividers.
- **Sticky Chapter Rail + 9-Chapter Canvas**: `xl:col-span-3` sticky broadsheet index (`01`–`09`) paired with `xl:col-span-9` alternating light (`#FFFFFF`, `#FAFBFD`, `#F4F6F9`) and dark (`#1D3554`, `#12263F`) chapters.

---

## 5. Motion & Interaction System (`motion/react` + `src/motion/presets.ts`)

All motion is wrapped in `<MotionConfig reducedMotion="user">`, governed by centralized presets in `src/motion/presets.ts`, and animates only compositor-friendly properties (`transform`, `opacity`, `clip-path`).

- **Centralized Timing & Curve Tokens (`src/motion/presets.ts`)**:
  - **Easing**: `EASE_EDITORIAL` (`[0.16, 1, 0.3, 1]`) — crisp deceleration without bounce.
  - **Durations**: `DURATION.micro` (`0.16s`), `DURATION.fast` (`0.22s`), `DURATION.base` (`0.38s`), `DURATION.slow` (`0.55s`), `DURATION.line` (`0.7s`).
  - **Springs**: `SPRING.nav`, `SPRING.tab`, `SPRING.gentle`, `SPRING.progress` (zero elastic overshoot).
  - **Reusable Variants**: `fadeIn`, `fadeUp`, `fadeDown`, `fadeLeft`, `fadeRight`, `scaleReveal`, `textMaskLine`, `imageClipReveal`, `lineDrawX`, `lineDrawY`, `staggerContainer`, `staggerItem`, `modalBackdrop`, `modalPanel`, `drawerPanel`.
  - **Viewport Configs**: `VIEWPORT_ONCE.default`, `VIEWPORT_ONCE.early`, `VIEWPORT_ONCE.tight` (trigger once cleanly).
- **Hero & Typography Reveals**:
  - `HeroSection` and `PageBanner` use `textMaskLine` (`y: '105%' -> '0%'` inside `overflow-hidden` masks) for display `h1` lines, `lineDrawX` / `lineDrawY` for architectural hairline grids and eyebrow dividers, a soft top-right radial copper wash, and layered entrance on the portrait, copper frame, and Prussian indigo backing block.
  - `EditorialImage` and `PortraitFrame` use `imageClipReveal` (`clipPath: inset(6% 0% 0% 0%) -> inset(0%)`) with smooth `onLoad` decode fade-in, inner architectural ring framing, one-time portrait sheen sweep, and restrained `group-hover:scale-[1.015]`–`[1.03]` zoom inside cropped mats.
- **Scroll-Linked Parallax (`useIsMobileViewport`)**:
  - Multi-layer `useScroll` + `useTransform` depth offsets in `HeroSection`, `PageBanner`, and `EditorialImage` are automatically disabled below `1024px` (`useIsMobileViewport`) and when `prefers-reduced-motion` is enabled.
- **Timeline Line Drawing & Hairline Sweeps**:
  - `EducationTimeline` and `CareerTimeline` draw their vertical architectural spine (`lineDrawY`), scale copper node markers on enter and hover, and reveal horizontal top copper hairline sweeps across hovered cards (`PublicationList` rows, `AchievementGrid` lead distinction, timeline cards).
  - Global CSS micro-utilities (`src/index.css`) provide Prussian Indigo `::selection` highlights, subtle Alabaster/Indigo scrollbars, and `.editorial-link-underline` directional hairline sweeps on text links.
- **Animated Counters (`AnimatedCounter` / `AnimatedMetricText`)**:
  - Viewport-triggered (`once: true`) numeric count-up in `ProfileHighlights` (`24+`, `14+`, `12`, `8`, `35+`) and `GuidanceSection` (`8 Awarded`, `4 In Progress`), rendering exact final values immediately when reduced motion is enabled.
- **Shared-Element Indicators (`layoutId`) & Micro-Interactions**:
  - Gliding copper underline + hover preview bar in `SiteHeader` (`header-nav-underline`), broadsheet active tick and live `01 / 09` chapter readout in `Home` (`broadsheet-active-bar`), active bar in `ResearchSection` (`research-active-bar`), and sliding tab fills in `PublicationList` (`pub-filter-pill`) and `EventGallery` (`gallery-filter-pill`).
  - `PublicationList` includes an animated search-clear button and `AnimatePresence` icon transitions on APA/BibTeX clipboard copy; `EventGallery` adds an upward-gliding `Inspect Plate` hover badge; `ContactSection` inputs animate a peer-focus copper underline bar; `CvPreviewModal` animates download button icon transitions.
- **Modals, Directional Lightboxes & Drawers (`AnimatePresence` + `useBodyScrollLock` + `useModalFocusTrap`)**:
  - Standardized `modalBackdrop`, `modalPanel`, and `drawerPanel` transitions across `CvPreviewModal`, `PublicationList` Dossier modal, `AchievementGrid` Certificate Lightbox, `EventGallery` Plate Lightbox, and `SiteHeader` Academic Index Drawer (with numeric `01`–`09` indices).
  - Certificate and Event Gallery lightboxes support directional Prev/Next slide transitions (`navDirection`) and Escape/Arrow keyboard navigation.
- **Route & Tab Transitions**: Non-blocking immediate mount entrance (`opacity: 0.85 -> 1`, `y: 8 -> 0` over `DURATION.fast`) in `MainLayout` and instant `animate` reveals on filtered grids (`PublicationList`, `EventGallery`) to guarantee zero blank flashes.

---

## 6. Interactive Features & Data Flow

- **CV Preview & Direct PDF Export (`CvPreviewModal` + `generateCvPdf`)**:
  - Displays a formatted live preview with staggered document sections.
  - Clicking **Download PDF** dynamically imports `jspdf` on demand and generates a paginated A4 PDF (`Prof_Dr_Arvind_K_Sharma_Academic_CV.pdf`) via Blob download.
- **Publications Archive (`PublicationList`)**: Category tab filtering (`All Works`, `Books & Textbooks`, `Journal Articles`, `Conference Papers`), live text search across titles/authors/venues/ISBN/years, one-click APA 7th & BibTeX clipboard copy with confirmation state, and Dossier modal.
- **Achievements & Gallery Lightboxes (`AchievementGrid`, `EventGallery`)**: Keyboard-navigable (`ArrowLeft`, `ArrowRight`, `Escape`) archival certificate plates (with reference code copy) and event photography plates.
- **Contact Inquiry Form (`ContactSection` + `POST /api/contact`)**: Client- and server-validated inquiry form with animated inline validation alerts, submission spinner, and smooth transition to a timestamped `INQ-YYYYMMDD-XXXX` reference receipt.

---

## 7. Accessibility & Motion Safeguards

- Skip-to-main-content link (`#main-content`) for keyboard navigation.
- Keyboard focus trapping & automatic trigger focus restoration (`src/hooks/useModalFocusTrap.ts`) plus ref-counted body scroll-locking (`src/hooks/useBodyScrollLock.ts`) across every modal, lightbox, and drawer.
- Explicit `aria-modal`, `aria-labelledby`, `role="tablist"` / `role="tab"` / `role="tabpanel"`, and `focus-visible` rings across all controls.
- Full `prefers-reduced-motion: reduce` support disabling parallax offsets, counter animations, smooth scroll behavior, and CSS transitions.
- Image `onError` fallbacks in `PortraitFrame` and `EditorialImage` ensuring zero broken image frames.

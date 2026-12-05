# Cool Alabaster, Prussian Indigo & Copper Executive Palette Redesign

A complete visual and typographic transformation replacing the prior Warm Ivory and Forest Green identity with an architectural **Cool Alabaster, Prussian Indigo, and Burnished Copper** palette and a sleek new **Cormorant Garamond + DM Sans + IBM Plex Mono** typographic system across every section, chapter band, modal, and downloadable CV.

## User Review & Critical Decisions

> [!IMPORTANT]
> The following design choices were confirmed in clarification and govern the full template restyling:

- **Color Palette Direction**: **Cool Alabaster (`#F4F6F9`), Prussian Indigo (`#12263F` / `#1D3554`), and Burnished Copper (`#B86B43` / `#98522E` / `#D68D66`)** across the entire application.
- **Chapter Polarity**: **High-contrast dark spotlight chapters** (Executive Leadership and Ph.D. Supervision rendered in layered Prussian Indigo and Twilight Indigo surfaces) alternating cleanly with balanced **Cool Alabaster and Crisp Gallery White** broadsheet sections.
- **Typography Refresh**: Upgraded display, prose, and tabular font pairing featuring **Cormorant Garamond** for editorial display headings, **DM Sans** for body copy and interactive controls, and **IBM Plex Mono** for years, ISBNs, accession codes, and institutional metrics.

---

## 1. Overview & Core Concept

- **What It Does**: Establishes a cohesive, museum-grade cool architectural color system and typographic voice across all nine portfolio routes, the 12-column homepage broadsheet, interactive research domain explorer, publication archive with citation copy, certificate lightbox viewer, quick-print CV modal, and downloadable HTML CV document.
- **Target Audience & Persona**: Senior academic leaders, university executives, institutional evaluators, and agency/consulting clients seeking a distinctive, authoritative showcase template that stands apart from conventional warm-cream or generic navy/emerald themes.
- **Key Value**: Delivers unmistakable visual individuality through crisp cool mineral surfaces, deep naval-indigo authority bands, and luminous burnished-copper hairlines while maintaining strict WCAG AA legibility across both light gallery chapters and dark spotlight chapters.

---

## 2. User Experience & Visual Design

- **Key User Flows**:
  - **First-Impression Hero & Sticky Broadsheet Navigation**: Visitors land on a Cool Alabaster (`#F4F6F9`) canvas with subtle architectural column hairlines, Prussian Indigo (`#12263F`) typography and portrait backdrop, and a Burnished Copper (`#B86B43`) offset frame, pull-quote rules, and scroll progress hairline.
  - **Alternating Chapter Rhythm**: As visitors scroll the broadsheet or jump via the sticky desktop index rail, light Cool Alabaster and crisp white sections alternate with two distinct dark chapters—Twilight Indigo (`#1D3554`) for *Executive Leadership* and Deep Prussian Indigo (`#12263F`) for *Ph.D. Supervision*—paired with luminous Patina Copper (`#D68D66`) accents.
  - **Interactive Archival Modals & Lightboxes**: Publication Dossier modals, the Certificate & Award Document Lightbox Viewer, and the Quick-Print CV Modal carry Prussian Indigo seal emblems, Copper framing borders, and crisp gallery-white reading sheets.
- **Visual Identity & Theme**:
  - *Aesthetic Direction*: Architectural gallery monograph—cool mineral restraint with crisp hairline geometry and warm metallic copper highlights.
  - *Color Palette & Mood (60-30-10 Allocation)*:
    - **60% Neutral Canvas**: `--color-canvas` Cool Alabaster (`#F4F6F9`), `--color-surface` Crisp White (`#FFFFFF`), and `--color-surface-tinted` Cool Mist (`#EBF0F5`) for secondary sections and segmented control tracks.
    - **30% Structural Surfaces & Typography**: `--color-prussian` Deep Prussian Indigo (`#12263F`), `--color-prussian-mid` Twilight Indigo (`#1D3554`), `--color-prussian-deep` Abyssal Indigo (`#0B1829`), `--color-ink` Charcoal Ink (`#1A202C`), and `--color-slate-ink` Cool Slate (`#556272`).
    - **10% Burnished Copper Accents**: `--color-copper` Burnished Copper (`#B86B43`) for hairlines, active underlines, and rules; `--color-copper-rich` Oxidized Copper (`#98522E`) for WCAG AA small text/hover CTAs on light surfaces; `--color-copper-bright` Patina Copper (`#D68D66`) for high-contrast highlights on dark Prussian Indigo chapters and footer blocks.
  - *Typography & Hierarchy*:
    - **Display / Headings**: `Cormorant Garamond` (500–700, italic for signature quotes and honorific subtitles) with balanced wrapping (`text-wrap: balance`).
    - **Body & UI Controls**: `DM Sans` (400–700) for clean readability across long-form biography prose, forms, and navigation.
    - **Tabular Metadata**: `IBM Plex Mono` (`tabular-nums`) for years, ISBN/DOI codes, registry IDs, and numerical indices.
- **Interactive Feedback & Motion**:
  - Copper-tinted focus rings, smooth 150–200ms hover transitions from Prussian Indigo (`#12263F`) to Oxidized Copper (`#98522E`) on primary buttons, and a top reading progress bar transitioning from Prussian Indigo into Burnished Copper.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Layered Indigo Polarity for Dark Spotlight Chapters**
  - *Chosen Approach*: Use **Twilight Indigo (`#1D3554`)** for the *Executive Leadership* chapter and **Deep Prussian Indigo (`#12263F`)** for the *Ph.D. Supervision* chapter and global footer, rather than using the exact same dark shade everywhere.
  - *Why*: Preserves visual distinction between neighboring dark chapters and establishes subtle architectural depth while staying 100% cohesive inside the Prussian Indigo spectrum.
  - *Alternatives Considered*: Using a pure black or warm charcoal chapter background was passed over because it breaks the cool Prussian Indigo identity.

- **Decision 2: Two-Tier Copper Contrast Tokens (`#98522E` vs. `#D68D66`)**
  - *Chosen Approach*: Pair **Oxidized Copper (`#98522E`)** for small interactive labels and hover fills on Cool Alabaster/White surfaces with **Patina Copper (`#D68D66`)** on dark Prussian Indigo surfaces, reserving **Burnished Copper (`#B86B43`)** for hairline dividers, borders, and progress accents.
  - *Why*: A single mid-tone copper fails WCAG AA contrast either on bright white or on dark indigo; splitting the metallic token into light-surface and dark-surface variants guarantees >=4.5:1 legibility everywhere.
  - *Alternatives Considered*: Using pale copper on light backgrounds would reduce text readability on metadata kickers and citation copy buttons.

- **Decision 3: Cormorant Garamond + DM Sans + IBM Plex Mono Pairing**
  - *Chosen Approach*: Replace the current fonts across the global stylesheet, HTML font imports, and downloadable CV styles.
  - *Why*: Cormorant Garamond's sculpted serifs and DM Sans's cool geometric clarity amplify the architectural Cool Alabaster and Prussian Indigo mood far better than warmer classical book fonts.
  - *Alternatives Considered*: Keeping the prior typography was passed over per user preference for a cohesive font refresh.

---

## 4. Technical Architecture & Data Strategy

- **Architecture & Component Palette Flow**:

```
┌──────────────────────────────────────────────────────────────────────┐
│  Global Theme Tokens & Typography (CSS Theme Variables + Font Stack) │
│  Cool Alabaster (#F4F6F9) │ Prussian Indigo (#12263F) │ Copper (#B86B43)│
└───────────────────────────────┬──────────────────────────────────────┘
                                │
        ┌───────────────────────┼───────────────────────┐
        ▼                       ▼                       ▼
┌───────────────┐       ┌───────────────┐       ┌───────────────┐
│ Chrome & Shell│       │ Broadsheet &  │       │ Modals &      │
│ • Reading Bar │       │ Page Chapters │       │ Lightboxes    │
│ • Sticky Header│      │ • Light Canvas│       │ • CV Sheet    │
│ • Slide Drawer│       │ • Dark Indigo │       │ • Certificate │
│ • Footer      │       │   Spotlights  │       │   Plate       │
│ • Next Nav    │       │ • Domain Tabs │       │ • Pub Dossier │
└───────────────┘       └───────────────┘       └───────────────┘
                                │
                                ▼
                ┌───────────────────────────────┐
                │ Downloadable HTML CV Endpoint │
                │ Synchronized Indigo & Copper  │
                │ Print-Ready Stylesheet        │
                └───────────────────────────────┘
```

- **State & Component Coverage**:
  - **Theme & Typography Tokens**: Global font imports (`Cormorant Garamond`, `DM Sans`, `IBM Plex Mono`), CSS custom properties in `@theme`, selection colors, dropcap copper accent color, and print styles.
  - **Shared Shell & Chrome**: Reading progress bar gradient, sticky header wordmark, active link copper underlines, slide-out directory drawer, footer, page banners, and contextual next-chapter navigation.
  - **Content Modules & Modals**: Hero split backdrop & hairline frame, highlight metric ribbon, biography & portrait frames, education & career timelines (supporting both light canvas and dark indigo spotlight variants), interactive research domain tabs, publication list & dossier modal, doctoral supervision registry, achievement grid & certificate plate lightbox, event gallery & photo lightbox, correspondence form, quick-print CV modal, and server-rendered downloadable HTML CV.
  - **Verification**: Full codebase sweep confirming zero leftover forest-green (`#263F35`) or warm-ivory (`#F7F5F0` / `#EDE9E0` / `#B69A65`) tokens, followed by TypeScript lint, production build compilation, and live HTTP verification.

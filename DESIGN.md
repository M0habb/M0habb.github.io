---
name: Mohab Mohamed — Creative Engineering Portfolio
description: Bespoke dark editorial and generative systems studio portfolio for Mohab Mohamed (AI, Cloud & Systems Engineering).
colors:
  bg-void: "#060608"
  bg-surface: "#0E0E12"
  bg-elevated: "#15151B"
  ink-primary: "#F3EFE6"
  ink-muted: "#9B9890"
  accent: "#FF4D1C"
  border-hairline: "rgba(243, 239, 230, 0.1)"
typography:
  display:
    fontFamily: "Syne, system-ui, sans-serif"
    fontSize: "8.2rem"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.04em"
  editorial-italic:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "8.5rem"
    fontWeight: 400
    lineHeight: 0.94
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.14em"
    fontFeature: "\"tnum\" 1, \"zero\" 1"
rounded:
  sm: "4px"
  md: "10px"
  lg: "16px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  2xl: "80px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.bg-void}"
    rounded: "{rounded.pill}"
    padding: "13px 24px"
  button-glass:
    backgroundColor: "rgba(243, 239, 230, 0.04)"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.pill}"
    padding: "13px 22px"
  spotlight-card:
    backgroundColor: "{colors.bg-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "28px"
  floating-dock:
    backgroundColor: "rgba(14, 14, 18, 0.78)"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.pill}"
    padding: "6px"
---

# Design System: Mohab Mohamed — Creative Engineering Portfolio

## Overview
**Creative North Star: "Obsidian Observatory & Signal Studio"**

This portfolio pairs high-contrast dark editorial typography (`Syne` paired with italic `Instrument Serif`), an interactive generative HTML5 Attention & Vector Field canvas, tactile magnetic spring controls, cursor-tracked surface lighting, and a lightweight tiled CSS noise layer (`opacity: 0.022`).

Recruiter legibility comes first: Mohab Mohamed's name, graduation year (`Ain Shams '28`), target internship focus, DST-accurate Cairo timezone, direct in-page navigation, visible email with 1-click copy, new-tab Resume PDF, and four proof items anchor the opening `100svh` frame with verified WCAG AA/AAA text contrast.

**Key Characteristics:**
- Deep obsidian void ground (`#060608`) layered with elevated charcoal surfaces (`#0E0E12`, `#15151B`), warm archival bone ink (`#F3EFE6`), crisp warm stone metadata (`#9B9890`), and a single vermilion accent (`#FF4D1C`).
- High-contrast typographic hierarchy: candidate name front and center (`clamp(2.65rem, 8vw, 5.75rem)`) with clean scale separation down to section headings, readable body prose, and tabular `JetBrains Mono` metrics.
- Tactile physics without scroll hijacking: native browser smooth scrolling respecting `prefers-reduced-motion`, spring-driven `<MagneticButton>` controls, and radial pointer-lit `<SpotlightCard>` containers.
- Full motion discipline: every continuous animation pauses or simplifies under `prefers-reduced-motion: reduce`.

## Colors
High-contrast dark-studio palette with warm archival bone foregrounds and a single vermilion signal accent.

### Primary & Accent
- **Signal Vermilion** (`#FF4D1C`): Interactive neural attention links, italic editorial emphasis, proof indices, active status highlights, and primary CTA fill. Uses `#060608` void ink for button labels (6.1:1 WCAG AA contrast).

### Neutral
- **Obsidian Void** (`#060608`): Primary viewport canvas and deep contrast text on vermilion buttons.
- **Studio Surface** (`#0E0E12`): Spotlight cards, telemetry wells, and translucent dock base.
- **Elevated Slate** (`#15151B`): Interactive pill highlights and elevated control fills.
- **Archival Bone** (`#F3EFE6`): Primary headings and copy (17.4:1 on void).
- **Warm Stone** (`#8E8B84`): Secondary labels, timestamps, and metadata (6.0:1 on void, 5.7:1 on surface).
- **Hairline Rule** (`rgba(243, 239, 230, 0.09)`): 1px structural boundaries separating telemetry, proof strips, and studio sections.

**The Single-Signal Rule.** Signal Vermilion (`#FF4D1C`) is the sole chromatic accent across interactive attention lines, primary buttons, and active telemetry indices—never mixed with competing purple or cyan neon gradients.

## Typography
**Display / Editorial / Body / Mono Fonts:** `Syne` (600, 700, 800) for monumental architectural headlines, `Instrument Serif` (400 italic) for sculptural high-fashion editorial emphasis, `Plus Jakarta Sans` (400, 500, 600) for readable narrative copy, and `JetBrains Mono` (400, 500) with tabular numerals (`tnum`, `zero`) for telemetry, timestamps, and proof metrics.

### Hierarchy
- **Monumental Display** (`Syne` 800 + `Instrument Serif` 400 italic, `clamp(2.35rem, 8.4vw, 8.5rem)`, line-height `0.94`, tracking `-0.04em`): Hero centerpiece spanning ~85% width on desktop with `0.16em` bottom reveal padding to prevent descender clipping.
- **Section Display** (`Syne` 700, `clamp(1.75rem, 3.2vw, 2.75rem)`, line-height `1.08`, tracking `-0.03em`): Chapter titles.
- **Body** (`Plus Jakarta Sans` 400–500, `1rem`, line-height `1.6`, measure `48ch`–`62ch`): Value proposition and descriptions.
- **Telemetry Mono** (`JetBrains Mono` 400–500, `11px`–`12px`, uppercase, tracking `0.12em`–`0.16em`, `tabular-nums`): Top telemetry bar, kicker, Cairo clock, and proof strip.

## Layout
Edge-to-edge architectural frame (`max-w-[1440px]` outer telemetry, `16px` mobile / `32px` tablet / `48px` desktop horizontal gutters) anchored by a full-viewport `min-h-[100svh]` living hero divided into four deliberate bands: Top Telemetry Bar, Monumental Centerpiece, Bottom Split Bar, and 4-column Hairline Proof Strip.

## Elevation & Depth
Depth comes from luminance stepping (`#060608` → `#0E0E12` → `#15151B`), translucent glass blur strictly on floating controls (`backdrop-filter: blur(18px)` on the Floating Dock and secondary glass CTA), radial cursor-driven illumination inside `<SpotlightCard>`, and a subtle `feTurbulence` film-grain overlay (`opacity: 0.032`).

## Shapes
Organic capsules (`9999px`) for tactile magnetic buttons and the floating navigation dock, balanced against crisp geometric surfaces (`16px` spotlight cards, `1px` full-bleed architectural hairlines).

## Components
- **NeuralFieldCanvas:** Full-bleed DPR-aware HTML5 canvas rendering geometric attention nodes connected by hairline vectors that gently deflect and illuminate in `#FF4D1C` near the pointer.
- **SpotlightCard:** Tracks `--x` / `--y` pointer coordinates directly via DOM style properties to cast a 60fps radial border and surface light cone without React re-renders.
- **MagneticButton:** Polymorphic button/anchor using `framer-motion` springs (`stiffness: 220`, `damping: 18`, `mass: 0.4`) gated to fine pointers and disabled under reduced motion.
- **FloatingDock:** Translucent obsidian bottom capsule appearing once scrolled past 45% of the hero viewport height, mirroring top-bar navigation (`Projects`, `Experience`, `Skills`, and `Contact`) with a spring-animated active pill (`layoutId`) and reliable bottom-of-page `Contact` activation.

## Do's and Don'ts
### Do:
- **Do** use deep void ink (`#060608`) on `#FF4D1C` filled buttons to preserve >6:1 WCAG AA contrast.
- **Do** wrap masked slide-up headline lines with `padding-bottom: 0.16em` so descenders never clip.
- **Do** pause canvas `requestAnimationFrame` loops when off-screen, hidden, or under `prefers-reduced-motion: reduce`.
- **Do** keep `tabular-nums` on the live Cairo clock (`CAI · HH:MM:SS EET`) and proof strip indices.

### Don't:
- **Don't** render white low-contrast copy on bright vermilion fills.
- **Don't** trigger React state updates on `pointermove` inside `<SpotlightCard>` or `<NeuralFieldCanvas>`.
- **Don't** run Lenis wheel hijacking or magnetic pull drift when `prefers-reduced-motion: reduce` is enabled.
- **Don't** ship generic SaaS stat boxes, neon purple/cyan gradients, or horizontal overflow on `390px` mobile.

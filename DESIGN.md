<!-- SEED: re-run /impeccable document once there's code to capture the actual tokens and components. -->

---
name: Highdrinx
description: Handcrafted wooden benches and display ledges — warm, grounded, made to last.
colors:
  walnut-deep: "#1e1810"
  walnut-surface: "#261e14"
  walnut-raised: "#2e2518"
  cream-primary: "#f0ebe0"
  cream-secondary: "#d6ceba"
  amber-accent: "#b07c3a"
  amber-accent-muted: "#7a5728"
typography:
  display:
    fontFamily: "'Young Serif', Georgia, serif"
    fontSize: "clamp(3rem, 8vw, 6rem)"
    fontWeight: 400
    lineHeight: 1.0
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "'Young Serif', Georgia, serif"
    fontSize: "clamp(1.75rem, 4vw, 2.75rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.005em"
  title:
    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 2vw, 1.375rem)"
    fontWeight: 500
    lineHeight: 1.3
  body:
    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  sm: "3px"
  md: "6px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "32px"
  lg: "64px"
  xl: "128px"
components:
  button-primary:
    backgroundColor: "{colors.cream-primary}"
    textColor: "{colors.walnut-deep}"
    rounded: "{rounded.none}"
    padding: "14px 40px"
  button-primary-hover:
    backgroundColor: "{colors.amber-accent}"
    textColor: "{colors.cream-primary}"
    rounded: "{rounded.none}"
    padding: "14px 40px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.cream-primary}"
    rounded: "{rounded.none}"
    padding: "14px 40px"
  button-ghost-hover:
    backgroundColor: "transparent"
    textColor: "{colors.amber-accent}"
    rounded: "{rounded.none}"
    padding: "14px 40px"
---

# Design System: Highdrinx

## 1. Overview

**Creative North Star: "The Walnut Cabinet"**

This system feels like the inside of a beautifully made piece of furniture: warm, deep, and materially grounded. The surface is never cold black and never safe beige. It is the color of walnut heartwood, the grain of old-growth timber, the amber warmth of a workshop at dusk. Every design decision should read as if it was made by the same hands that shaped the benches.

Typography is unhurried. Young Serif carries the voice of a museum placard next to a well-made object: contemporary enough to feel now, warm enough to feel human. Bricolage Grotesque handles utility without friction. Together they speak like the maker, not the marketer.

Motion is choreographed but never performative. Reveals should feel like an object emerging into light, not a landing-page animation. Scroll-triggered opacity and translate entrances, ease-out-expo timing, respect for `prefers-reduced-motion`. Nothing bounces. Nothing pulses.

This system explicitly rejects: generic Shopify theme layouts (cookie-cutter grid, lazy lifestyle photography, same-as-everyone visual language), Etsy marketplace aesthetics (homemade feel, busy listings, discount signaling), and editorial-magazine affectation (italic display serif drop caps, broadsheet three-column grids) that has no root in the brand's physical product.

**Key Characteristics:**
- Deep walnut surface as the primary canvas — the palette IS the material
- Committed color strategy: warm umber carries 60%+ of each brand surface
- Young Serif for display: contemporary old-style with warmth, not elegance for its own sake
- Square-cornered buttons and forms: no rounded softness, no template feeling
- Imagery earns its place: one decisive product photograph beats five mediocre ones
- Choreographed scroll reveals on brand surfaces; flat and clear on account surfaces

## 2. Colors: The Walnut Palette

One dark, warm material carries the brand; cream type reads against it; amber is the single deliberate accent.

### Primary
- **Walnut Deep** (`#1e1810` / `oklch(14% 0.025 55deg)`): The primary page background on all brand surfaces. Not black: a warm, very dark brown. The surface the product sits on.
- **Walnut Surface** (`#261e14` / `oklch(17% 0.028 55deg)`): Slightly elevated surface — nav bar, section backgrounds that lift off the page, product cards at rest.
- **Walnut Raised** (`#2e2518` / `oklch(20% 0.03 55deg)`): Hover and active states on surface-level elements; input backgrounds; subtle differentiation without contrast shock.

### Secondary
- **Amber Accent** (`#b07c3a` / `oklch(58% 0.09 65deg)`): The single accent color. Used for primary CTA hover states, active nav indicators, and price figures. Never used for decoration. Its presence signals action or significance.
- **Amber Muted** (`#7a5728` / `oklch(42% 0.07 60deg)`): Subdued amber for secondary accent uses — borders on focused inputs, subtle highlights. Never as prominent as Amber Accent.

### Neutral
- **Cream Primary** (`#f0ebe0` / `oklch(93% 0.012 85deg)`): Primary text and icons on all dark surfaces. Warm white, never pure white. Also the background color for the account (product-register) surfaces.
- **Cream Secondary** (`#d6ceba` / `oklch(84% 0.015 80deg)`): Secondary text, metadata, captions, placeholder text. Enough contrast for legibility, less presence than primary.

### Named Rules
**The One Accent Rule.** Amber appears on ≤15% of any given screen. It signals action (CTA hover, price) or active state. Using it on decorative elements dilutes its meaning. When in doubt, omit it.

**The No-Pure-Black Rule.** The background is never `#000`. The surface is walnut. If a color passes the "could this be a generic dark mode?" test, it is wrong.

## 3. Typography

**Display Font:** Young Serif (Google Fonts), fallback: Georgia, serif
**Body / UI Font:** Bricolage Grotesque (Google Fonts), fallback: system-ui, sans-serif

**Character:** Young Serif has the warmth of a 1970s museum catalog without its stuffiness: an old-style serif that feels contemporary because it has honest proportions and no affectation. Bricolage Grotesque is a variable grotesque with character — not a neutral workhorse like Inter, but not precious either. Together: a maker's voice and a craftsperson's handwriting.

### Hierarchy
- **Display** (400 weight, `clamp(3rem, 8vw, 6rem)`, line-height 1.0): Hero headings only. One per page section maximum. Set in Young Serif, slightly negative tracked. At this size it should feel like the name on a gallery placard.
- **Headline** (400 weight, `clamp(1.75rem, 4vw, 2.75rem)`, line-height 1.15): Section headings, product names on detail pages. Young Serif. Never shouted; always considered.
- **Title** (500 weight, `clamp(1.1rem, 2vw, 1.375rem)`, line-height 1.3): Sub-section labels, card titles, nav items. Bricolage Grotesque. The bridge between display and body.
- **Body** (400 weight, 1rem, line-height 1.65): Running text, product descriptions, about page prose. Bricolage Grotesque. Max line length 68ch. Generous leading: the brand never rushes.
- **Label** (500 weight, 0.75rem, letter-spacing 0.08em, uppercase): Tags, material callouts, "SOLD OUT", filter labels, form field labels. Bricolage Grotesque. Short runs only. Never used for body copy.

### Named Rules
**The Unhurried Scale Rule.** Ratio between display and body is never less than 3:1. A flat type scale reads as uncommitted. Every step in the hierarchy should feel like a deliberate choice, not a default.

**The Serif-for-Voice Rule.** Young Serif appears only in display and headline roles. It is the brand's speaking voice. Using it at body size makes it a wallpaper texture, not a voice. Bricolage Grotesque handles all utility.

## 4. Elevation

This system is flat-by-default. Brand surfaces have no drop shadows; depth is communicated through tonal layering (Walnut Deep → Walnut Surface → Walnut Raised) and deliberate spacing. A product card is not elevated above the background with a shadow; its lighter surface color distinguishes it.

The account surface (customer orders, profile) may use a very subtle ambient shadow on form fields and containers to signal interactivity — but at `box-shadow: 0 2px 8px oklch(0% 0 0 / 0.3)` maximum. Nothing lifter, nothing decorative.

**The Tonal Depth Rule.** Depth comes from the walnut ramp, not from shadows. If an element needs a shadow to feel elevated, it needs a different background color first.

## 5. Components

### Buttons
The buttons are square-cornered and deliberate. No rounded pill shapes; no soft edges. These are objects made by someone who cares about precision.

- **Shape:** No radius (0px). Sharp corners signal craft and intentionality.
- **Primary (light on dark):** Cream Primary background (`#f0ebe0`), Walnut Deep text (`#1e1810`), padding 14px 40px. Label weight, letter-spacing 0.06em.
- **Primary Hover:** Amber Accent background (`#b07c3a`), Cream Primary text. Transition: `background 200ms cubic-bezier(0.16, 1, 0.3, 1)`.
- **Ghost (on dark surfaces):** Transparent background, 1px Cream Secondary border, Cream Primary text. Hover: border becomes Amber Accent, text becomes Amber Accent.
- **Focus:** `outline: 2px solid {colors.amber-accent}`, `outline-offset: 3px`. Never suppressed.

### Cards / Product Containers
Product listings are not card-grid templates. The image IS the product; the container is minimal.

- **Corner Style:** No radius on the container. The image may have none or `3px` — never more.
- **Background:** Walnut Surface (`#261e14`) at rest; Walnut Raised (`#2e2518`) on hover.
- **Shadow:** None.
- **Border:** None at rest. On focus-within or keyboard navigation: 1px Amber Muted.
- **Internal Padding:** 16px beneath the image, 24px on sides for the text area.
- **Image:** Full-bleed, no padding, no forced aspect-ratio box that shows background color while loading.

### Inputs / Fields
Account-surface treatment: clean, honest, functional.

- **Style:** 1px Cream Secondary bottom-border only (no box). Walnut Raised background on brand surfaces; Cream Primary background on account surfaces. No radius.
- **Focus:** Bottom border shifts to Amber Accent (2px). No glow, no box-shadow.
- **Error:** Bottom border becomes `oklch(60% 0.18 25deg)` (a warm brick-red). Error text in the same color, Label size, below the field.
- **Disabled:** 50% opacity. No interaction.

### Navigation
- **Style:** Fixed top bar. Walnut Surface background (`#261e14`). Left: wordmark in Young Serif, Title weight. Right: nav links in Label style, Cream Secondary by default, Cream Primary on hover. Cart icon far right.
- **Active state:** Amber Accent underline (2px, offset 4px) on the active page link.
- **Mobile:** Hamburger reveals a full-height drawer from the left. Same background as nav bar. Links at Headline scale. No animation gymnastics: `transform: translateX` in, ease-out-expo, 280ms.

### Product Detail: Image-Text Split
The signature layout of the PDP. Not a card; a deliberate editorial composition.

- **Large image column (left, ~58% width on desktop):** Full-height, scroll through product shots. No thumbnail grid by default: previous/next arrows, subtle.
- **Info column (right, ~38%, sticky):** Product name in Headline. Material in Label above the name. Price in Title weight, Amber Accent. Dimensions in Body, Cream Secondary. Add-to-cart button (Primary) full-width. Confirmation message appears inline below the button — no modal, no toast outside the column.

## 6. Do's and Don'ts

### Do:
- **Do** use `oklch()` for all color definitions in the actual CSS. The hex values in this file are sRGB approximations for tooling; the source of truth is the walnut ramp.
- **Do** use Young Serif only at display (≥1.75rem) sizes. Below that, Bricolage Grotesque.
- **Do** let product photography carry the brand surface. One image that shows grain, weight, and light is worth more than three cropped catalog shots.
- **Do** use square corners on interactive elements (buttons, inputs, containers). The 0px radius is intentional.
- **Do** apply `prefers-reduced-motion: reduce` media query to every choreographed scroll entrance. The animation is an enhancement, not the experience.
- **Do** treat the account surface as a product-register surface: lighter (Cream Primary background), less art direction, more clarity.
- **Do** vary vertical spacing for rhythm: hero sections breathe at 128px, sections at 64px, groups at 32px. Never the same margin everywhere.

### Don't:
- **Don't** use a generic Shopify theme layout: cookie-cutter product grid, same-as-everyone-else nav, stock lifestyle photography, hero with headline + sub + two CTA buttons side by side.
- **Don't** use Etsy marketplace aesthetics: busy product listings, discount callout badges, "Handmade with love" copy patterns, cluttered category sidebars.
- **Don't** use pure black (`#000000`) anywhere. The background is walnut, not void. If it passes the "generic dark mode" test, rethink it.
- **Don't** round button or container corners. Pill-shaped buttons belong to a different brand register: softer, more consumer-app, less maker.
- **Don't** use `background-clip: text` gradient effects. The typography has no need for decoration; weight and scale carry emphasis.
- **Don't** put a grid of identical icon-title-text cards anywhere. This pattern is the fingerprint of a template, not a design.
- **Don't** use editorial-magazine aesthetics (display serif with italic drop caps, broadsheet column grids, tracked uppercase section labels above every heading) unless the specific surface is a long-form written piece. That lane is saturated and doesn't match this brand's register.
- **Don't** use `border-left` accent stripes on cards, callouts, or alerts. Rewrite with background tints or full borders.
- **Don't** open a modal as a first response to any user action. Inline confirmation, inline forms, inline feedback first.

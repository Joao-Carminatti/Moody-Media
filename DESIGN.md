---
name: Moody Media
description: Light, precise agency site at Linear/Vercel craft, with one green reserved for the diagnosis action.
colors:
  canvas: "#f6f7f9"
  panel: "#ffffff"
  ink: "#0c0e13"
  ink-2: "#161a22"
  ink-3: "#262b36"
  line: "#e3e6eb"
  line-strong: "#cfd4dc"
  muted: "#5b6472"
  faint: "#8a93a1"
  brand: "#15803d"
  brand-hover: "#116a32"
  brand-soft: "#e8f5ec"
  live: "#22c55e"
typography:
  display:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3rem, 8.4vw, 5.75rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.2vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "\"ss01\", \"cv11\""
  label:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  focus: "6px"
  inner: "12px"
  card: "14px"
  shell: "16px"
  pill: "999px"
spacing:
  gutter: "20px"
  gutter-md: "32px"
  panel: "24px"
  panel-md: "32px"
  section: "80px"
  section-md: "120px"
  container: "1152px"
components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.panel}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.brand-hover}"
  button-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.panel}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
    height: "46px"
  button-dark-hover:
    backgroundColor: "{colors.ink-3}"
  button-outline:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
    height: "46px"
  panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.card}"
    padding: "{spacing.panel}"
  input:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.inner}"
    padding: "12px 14px"
    height: "48px"
  chip:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.muted}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  ink-band:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.panel}"
    padding: "{spacing.section-md}"
---

# Design System: Moody Media

> Provisional brand look. PRODUCT.md marks colors, logo and fonts as provisional (see BRANDING.md). The tokens below record what the site ships today and stay normative until the owners replace the brand; the structure (one action color, ink bands, hairline panels) is the part meant to survive a rebrand.

## Overview

**Creative North Star: "The Measured Desk"**

A light, precise working surface: cool near-white ground, white panels outlined by hairlines, ink type set tight, and almost no color. The craft bar is Linear and Vercel, which here means restraint over ornament: depth from a 1px border plus a soft offset shadow, motion that is orchestrated once in the hero and quiet everywhere else, and a single green that only ever means "book the diagnosis."

Density is calm and generous. Sections breathe (80px, 120px from tablet up), copy stays in narrow measures, and the page alternates canvas, white, and a deep ink band that carries the method and the closing call into the footer. Headlines carry their emphasis by tone, not by weight or a second face: the tail of a headline drops to slate.

This is the canon direction chosen by the owners over unconventional directions. It refuses the dark-neon tech-agency look and the stock template of icon-card grids and gradient blobs.

**Key Characteristics:**
- Cool near-white canvas with white hairline panels; ink bands for the method, closing call and footer.
- One green, reserved for the diagnosis action.
- One sans family (Hanken Grotesk), semibold headings, tight negative tracking, tabular numerals.
- Pill buttons, 14px panels, monogram avatars, drawn stroke SVG icons.
- Pointer-tracked spotlight border on panels and service rows; scroll-drawn method line.

## Colors

A near-monochrome cool-slate palette with one functional green.

### Primary
- **Diagnosis Green** (brand): the only chromatic color in the system. Fills the diagnosis button in the header, hero, mobile menu, form and closing call, and nothing else. Hover deepens to **Deep Diagnosis Green** (brand-hover). **Green Mist** (brand-soft) appears only behind the form's success message, outlined by the green at 25%.
- **Presence Green** (live): the pulsing presence dot in the hero partners panel. Status only, never text or fills.

### Neutral
- **Cool Paper** (canvas): page ground and inner fills (case visuals, partner cards on white sections, hover rows).
- **Panel White** (panel): panels, form fields, chips, and alternating white sections.
- **Night Ink** (ink): text, the dark button, focus rings, selection, the ink bands and footer. Ink-3 is the dark button's hover; ink-2 is held for dark surfaces.
- **Hairline** (line): default 1px borders and dividers. **Firm Hairline** (line-strong) for input strokes, outline buttons and inactive bullets.
- **Slate** (muted): secondary text, leads, and the toned tail of headlines.
- **Fog** (faint): placeholders, inert icons, separators. Not for running text.

### Named Rules
**The One Green Rule.** Green means "book the diagnosis." It never decorates, never highlights a word, never fills an icon. If an element is not the diagnosis action (or its success state), it is ink or slate.

**The Ink Band Rule.** Dark surfaces are full-bleed Night Ink bands, not dark cards. On them, text drops to white at 60-65% for secondary copy and borders go white at 10%.

## Typography

**Display Font:** Hanken Grotesk (with ui-sans-serif, system-ui)
**Body Font:** Hanken Grotesk (same family)

**Character:** One humanist grotesk doing everything, made sharp by semibold weight and tight negative tracking on headings; stylistic sets ss01 and cv11 are on globally.

### Hierarchy
- **Display** (600, clamp(3rem, 8.4vw, 5.75rem), 0.95, -0.045em): the home hero H1 only. The closing call uses a sibling size (clamp(2.4rem, 6.5vw, 5.25rem), 0.98) and inner-page H1s step down (clamp(2.4rem, 6vw, 4.5rem), 1, -0.04em).
- **Headline** (600, clamp(2rem, 4.2vw, 3.25rem), 1.05, -0.035em): section H2s. Service rows use a larger title at 1.75rem to 2.25rem.
- **Title** (600, 1.25rem to 1.5rem, -0.025em): card, step and differentiator headings; timeline steps at 1.125rem, -0.02em.
- **Lead** (400, 1.125rem rising to 1.25rem at md, 1.6, slate): the paragraph under a heading.
- **Body** (400, 1rem / 0.95rem, relaxed 1.625, slate on cards): answers capped at 68ch, card copy around 28rem.
- **Label** (600, 0.875rem): form labels, footer column titles, panel captions. Meta at 0.75rem medium.

### Named Rules
**The Toned Tail Rule.** Heading emphasis is a tonal shift, not a style shift: the last clause turns slate (white at 55% on ink), same weight, same face. No italics, no serif, no color.

**The Tabular Rule.** Numbers that count or sequence (timeline steps, counters) are tabular.

## Layout

A centered container capped at 72rem with 1.25rem gutters (2rem from 768px). Desktop compositions sit on a 12-column grid: section heads split 7/5 (heading left, lead right, bottom-aligned), the hero splits 7/5 copy to partners panel, and the partners section runs a sticky 4-column heading beside 8 columns of cards. Everything collapses to a single column on phones with the primary action above the fold.

Vertical rhythm is a single section unit: 80px, 120px from 768px. Sections alternate canvas and white, separated by a top hairline; ink bands interrupt the rhythm for the method and the closing call, and the closing call fuses into the footer across a white-10% rule. Inside sections, heading to content spacing is 56px to 80px.

## Elevation & Depth

Hybrid: hairline borders define edges, and a soft, low, offset shadow gives panels just enough lift off the canvas. Shadows are cool ink at low alpha, never black, never hard.

### Shadow Vocabulary
- **Panel** (`0 1px 2px rgba(12,14,19,0.04), 0 8px 24px -12px rgba(12,14,19,0.12)`): every resting panel.
- **Lift** (`0 2px 4px rgba(12,14,19,0.05), 0 18px 40px -18px rgba(12,14,19,0.22)`): the hero partners panel, the mobile menu, the cookie bar, and case visuals on hover.
- **Header condensed** (`0 8px 30px -12px rgba(12,14,19,0.18)` with white 80% and backdrop blur): the header shell once scrolled past 8px.
- **Green action glow** (inset white 18% top edge plus `0 6px 18px -8px` green at 60%): the diagnosis button only.

### Atmosphere
- **Top light:** a white-to-transparent vertical fade (white to 0 at 70%) behind the hero and page headers; on ink bands, a wide white-6% glow blurred at the top edge. Neutral only, never tinted.

### Named Rules
**The Hairline First Rule.** Edges come from a 1px border; the shadow only lifts. Never a shadow without a border on a light surface.

## Shapes

Soft, consistent rounding in a small set: pills for every button, chip and icon disc; 14px for panels, case visuals and grouped grids; 12px for inner cards, fields and icon tiles; 16px for the floating header shell; 6px for focus rings and ghost buttons. Grouped content shares one outer radius and divides internally with hairlines (service list, FAQ) or a 1px gap over the line color (differentiators grid). Avatars are circles ringed in 2px white.

## Components

### Buttons
Confident pills, semibold, with a drawn arrow that nudges 3px right on hover.
- **Shape:** full pill (999px), min height 46px (48px in hero and closing call, 40px in the header).
- **Primary (diagnosis):** Diagnosis Green on white text with the green action glow; hover deepens and the glow widens.
- **Dark:** Night Ink, hover to ink-3. Used for WhatsApp.
- **Outline:** white with Firm Hairline border, hover border to ink; on ink bands transparent with white-25% border.
- **Ghost:** bare text link with arrow, hover to slate (white 70% on ink).
- **Press:** 1px down and 0.99 scale. Disabled at 60% with a progress cursor.

### Chips
- **Style:** white pill, Hairline border, 12-13px medium text in slate or ink at 75%; optional 14px stroke icon.
- **State:** static tags (service includes, case services). The **Demonstração** badge is a solid ink pill with white text and must stay on every demo case.

### Cards / Containers
- **Corner Style:** 14px.
- **Background:** white on canvas sections, canvas on white sections.
- **Shadow Strategy:** Panel at rest; Lift for the hero panel and on case hover.
- **Border:** 1px Hairline always.
- **Internal Padding:** 24px, 28-40px from md.

### Inputs / Fields
- **Style:** white, Firm Hairline stroke, 12px radius, 48px min height, faint 1px ink shadow; placeholder in Fog; caret in green.
- **Focus:** border to ink plus a 4px ink-8% halo; hover border to ink at 40%.
- **Error:** red border, red message below with role alert.
- **Select:** native appearance removed, drawn slate chevron at right.

### Navigation
- **Header:** sticky floating shell, transparent at top; past 8px it condenses into a white-80% blurred 16px-radius bar with a hairline and soft shadow (500ms, expo-out). Links are 0.92rem slate pills, hover to ink on a 5% ink wash. The green diagnosis button sits at the right.
- **Mobile:** a 40px round toggle whose two bars cross into an X; the menu drops as a Lift panel with full-width rows and the diagnosis button at the end. Closes on Escape and outside click.
- **Footer:** ink band, four columns, white-60% links with an underline that draws on hover, and an oversized wordmark at white 7%.

### Spotlight Border (signature)
A 260px radial highlight in ink at 35% follows the pointer around a panel's 1px edge, fading in over 0.4s on hover. Used on service rows, partner cards, differentiator cells and the hero panel.

### Partners Panel (signature)
A Lift panel framing an inset canvas tray: monogram avatar rows with name and role, the pulsing presence dot, and a WhatsApp plus "Quem está por trás" button pair; beneath it, a cycling "Medir, otimizar, escalar" caption with three progress ticks.

### Method Timeline (signature)
Numbered tabular discs joined by a 1px line that draws itself with scroll (spring-smoothed); horizontal on desktop, vertical on phones; dark variant on the ink band.

### Motion
One orchestrated hero entrance (rise: 12px up, blur 3px to sharp, 0.6s expo-out, staggered by 50ms); one ambient 3D loop in the hero illustration (CSS 3D only: a phone that sways gently shows the customer journey the agency builds, an Instagram ad with a tap on "Saiba mais", the site with a tap on "Chamar no WhatsApp", then the WhatsApp chat; step cards float in front at depth and the active one turns ink; a "Novo contato, via anúncio no Instagram" card arrives forward; the scene tilts slightly toward a fine pointer; it pauses offscreen or in a hidden tab and stays still on the chat under reduced motion. The visitor's WhatsApp bubble uses Green Mist, since it is the conversion the green action leads to); restrained reveals elsewhere; header condensing on scroll; method line drawn by scroll. All animation and transitions are off under reduced motion.

## Do's and Don'ts

### Do:
- **Do** keep green for the diagnosis action and its success state only.
- **Do** give every light-surface container a 1px Hairline border and, if it lifts, the Panel shadow.
- **Do** carry emphasis in headings with the toned tail (slate, or white 55% on ink).
- **Do** use pills for actions and tags, 14px for containers, 12px for fields and inner cards.
- **Do** draw icons as 24px-grid stroke SVGs at width 2 with round caps.
- **Do** put dark content in full-bleed ink bands, with white 60-65% secondary text.
- **Do** label demonstration cases with the ink Demonstração pill.

### Don't:
- **Don't** use green for highlights, icons, borders or decoration.
- **Don't** add kicker or eyebrow labels above headings; page context lives in the breadcrumb.
- **Don't** introduce a second typeface, italics or serif accents for emphasis.
- **Don't** build icon-card grids or colored gradient blobs, or turn dark sections into neon tech styling; the only atmosphere is the neutral top light.
- **Don't** use hard or black shadows; shadows are cool ink at low alpha.
- **Don't** set running text in Fog (faint); it is for placeholders and inert marks.

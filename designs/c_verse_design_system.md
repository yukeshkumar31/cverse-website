---
name: "C-VERSE — Fun-Learning Tech Platform"
description: "Dark-first, structured technical-editorial design system for C-VERSE, bridging education and IT through curriculum, projects, stories, and games."
---

## Overview

C-VERSE is a fun-learning technology platform that democratizes the power to build technology—turning school students, college students, beginners, parents, and curious learners into thinkers, builders, and innovators. The visual language pairs a deep obsidian canvas with electric cobalt blue accents, crisp hairline grids, and pill-shaped interactive controls. It balances technical credibility with approachable warmth.

## Colors

The palette is anchored by electric cobalt (`#2563EB`) from the C-VERSE mark, paired with deep obsidian dark-mode surfaces (`#11131B` and `#191B23`) that prevent halation while keeping white and soft-lavender text (`#E1E2ED`) effortlessly legible. A warm terracotta-amber accent (`#EB6A29`) highlights playful learning moments, games, and interactive badges.

```yaml
colors:
  brand-cobalt: "#2563EB"
  accent-amber: "#EB6A29"
  light:
    primary: "#004AC6"
    on-primary: "#FFFFFF"
    primary-container: "#2563EB"
    on-primary-container: "#EEEFFF"
    secondary: "#495C95"
    on-secondary: "#FFFFFF"
    secondary-container: "#ACBFFF"
    on-secondary-container: "#394C84"
    tertiary: "#943700"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#BC4800"
    on-tertiary-container: "#FFEDE6"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    background: "#FAF8FF"
    on-background: "#191B23"
    surface: "#FAF8FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F3FE"
    surface-container: "#EDEDF9"
    surface-container-high: "#E7E7F3"
    surface-container-highest: "#E1E2ED"
    on-surface: "#191B23"
    on-surface-variant: "#434655"
    outline: "#737686"
    outline-variant: "#C3C6D7"
  dark:
    primary: "#B4C5FF"
    on-primary: "#002A78"
    primary-container: "#2563EB"
    on-primary-container: "#EEEFFF"
    secondary: "#B4C5FF"
    on-secondary: "#182D63"
    secondary-container: "#33467E"
    on-secondary-container: "#A4B6F5"
    tertiary: "#FFB596"
    on-tertiary: "#581E00"
    tertiary-container: "#BC4800"
    on-tertiary-container: "#FFEDE6"
    error: "#FFB4AB"
    on-error: "#690005"
    background: "#11131B"
    on-background: "#E1E2ED"
    surface: "#11131B"
    surface-container-lowest: "#0C0E16"
    surface-container-low: "#191B23"
    surface-container: "#1D1F27"
    surface-container-high: "#282A32"
    surface-container-highest: "#32343D"
    on-surface: "#E1E2ED"
    on-surface-variant: "#C3C6D7"
    outline: "#8D90A0"
    outline-variant: "#434655"
```

## Typography

**Mulish** brings geometric clarity and strong display weight to headlines like *THINK. BUILD. EVOLVE.* **Instrument Sans** handles body copy and UI labels with clean, open counters for long-form readability. **Source Code Pro** anchors eyebrows, code snippets, and curriculum module tags.

```yaml
typography:
  display-lg:
    fontFamily: "Mulish"
    fontSize: 56px
    fontWeight: 800
    lineHeight: 64px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Mulish"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Mulish"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -1px
  display-md-mobile:
    fontFamily: "Mulish"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Mulish"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Mulish"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Mulish"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Mulish"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
```

## Layout & Spacing

Desktop layouts use a 12-column centered container (`max-w-7xl`, 1280px) with 32px horizontal page padding and generous vertical section rhythm (64px–96px between major bands). Mobile collapses multi-column grids to a single column with 16px–24px padding. All spacing follows an 8px grid with 4px half-steps for tight component internals.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  section-lg: 96px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on tonal surface stepping (`surface-container-lowest` `#0C0E16` -> `surface` `#11131B` -> `surface-container-low` `#191B23` -> `surface-container` `#1D1F27` -> `surface-container-high` `#282A32`) combined with 1px `outline-variant` hairline borders. Avoid heavy drop shadows, neon glow blobs, and glassmorphic blur on content cards.

## Shapes

Interactive buttons, navigation pills, language toggles, and status chips use full pill radii (`9999px`), preserving the signature rounded-pill aesthetic of the C-VERSE navigation and CTAs. Content cards, curriculum previews, and interactive containers use `16px` (`lg`) or `12px` (`md`) radii, with `8px` (`DEFAULT`) for nested badges and code blocks.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp and purposeful: interactive pill buttons and card hovers respond within 150ms, while larger section reveals decelerate smoothly over 250ms. Honor `prefers-reduced-motion` and animate only `transform`, `opacity`, and color properties.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Encouraging, direct, and builder-focused. Speak plainly about learning by doing ("Let's Fun-Code", "Start with the curriculum", "When you are ready, Knock"). Avoid corporate buzzwords.
- **Capitalisation:** Sentence case for section headings, card titles, and navigation; uppercase reserved for short `mono-sm` eyebrow labels (`WHY WE EXIST`, `CURRICULUM`, `GAMES`).
- **Terminology:** Keep C-VERSE's core pillar names consistent everywhere: **Curriculum**, **Projects**, **Stories**, **Games**, and **Knock**.
- **Button and action labels:** Action-first verb phrases (`Start with the Curriculum`, `Explore Projects`, `Play Coding Games`, `Knock to Connect`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

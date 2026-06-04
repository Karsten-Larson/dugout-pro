---
name: Dugout Pro
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#44474d'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#75777e'
  outline-variant: '#c5c6ce'
  surface-tint: '#4e5f7c'
  primary: '#04162f'
  on-primary: '#ffffff'
  primary-container: '#1a2b45'
  on-primary-container: '#8293b2'
  inverse-primary: '#b6c7e8'
  secondary: '#b6171e'
  on-secondary: '#ffffff'
  secondary-container: '#da3433'
  on-secondary-container: '#fffbff'
  tertiary: '#001c03'
  on-tertiary: '#ffffff'
  tertiary-container: '#003308'
  on-tertiary-container: '#4ea44f'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d6e3ff'
  primary-fixed-dim: '#b6c7e8'
  on-primary-fixed: '#091c35'
  on-primary-fixed-variant: '#374763'
  secondary-fixed: '#ffdad6'
  secondary-fixed-dim: '#ffb3ac'
  on-secondary-fixed: '#410003'
  on-secondary-fixed-variant: '#930010'
  tertiary-fixed: '#9df898'
  tertiary-fixed-dim: '#82db7e'
  on-tertiary-fixed: '#002204'
  on-tertiary-fixed-variant: '#005312'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
  turf-green: '#388E3C'
  action-red: '#D32F2F'
  home-navy: '#1A2B45'
  clay-orange: '#E67E22'
  border-subtle: '#E0E0E0'
  text-main: '#0F172A'
typography:
  display-lg:
    fontFamily: Archivo Narrow
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Archivo Narrow
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Archivo Narrow
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 28px
  headline-md:
    fontFamily: Archivo Narrow
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-bold:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
  data-mono:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  margin-mobile: 16px
  margin-desktop: 32px
  gutter: 12px
  touch-target: 48px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
---

## Brand & Style

The brand personality is **authoritative, energetic, and dependable**. It is designed for coaches who need to make quick, confident decisions in high-glare, outdoor environments. The design system prioritizes functional utility over decorative flair, evoking the "rugged professional" feel of high-end sports equipment.

The chosen style is **High-Contrast / Modern**. It utilizes a "Utility-First" aesthetic that blends the structural rigidity of architectural blueprints with the vibrant energy of professional sports broadcasting. 

**Design Principles:**
- **Clarity under Sunlight:** High-contrast ratios and bold strokes ensure readability on mobile devices in bright field conditions.
- **Physicality:** Large touch targets and distinct surface boundaries accommodate "active" usage scenarios where precision may be limited.
- **Urgency & Status:** Color is used strictly as a communication tool to denote defensive strength, player availability, and safety thresholds.

## Colors

The palette is rooted in traditional baseball aesthetics but modernized for digital clarity. 

- **Primary (Home Navy):** Used for structural elements, headers, and primary navigation to provide a grounded, professional foundation.
- **Secondary (Action Red):** Reserved for critical actions, alerts, "Inactive" states, and "Must-Address" safety warnings.
- **Tertiary (Turf Green):** Applied to success states, "Active" toggles, and high-skill ratings (4-5 stars).
- **Clay Orange (Accent):** A specialized utility color used for "Developmental" warnings or mid-tier status.

The background is kept intentionally near-white (`#F8F9FA`) to minimize screen glare and maximize the "pop" of the primary navy and action colors. Text uses a deep slate (`#0F172A`) rather than pure black to maintain high contrast without causing visual vibration.

## Typography

This design system uses a triple-font approach to balance impact, readability, and data density.

- **Headlines (Archivo Narrow):** A condensed, athletic sans-serif that allows for longer player names and position titles to fit in tight horizontal spaces (like lineup grids) without losing impact. Use All-Caps for top-level navigation and section headers.
- **Body (Inter):** A neutral, highly legible face used for all instructional text, player profiles, and settings.
- **Data (JetBrains Mono):** Used specifically for inning numbers, skill ratings (1-5), and time-based metrics to ensure character alignment in tabular views.

**Scaling Strategy:** Headlines should scale down aggressively on mobile to preserve screen real estate for the lineup grid, while body text remains large (minimum 16px) to ensure legibility while the coach is moving or outdoors.

## Layout & Spacing

This design system follows a **Mobile-First Fixed-Fluid hybrid grid**. 

- **Mobile (Default):** A single-column layout with 16px side margins. The Fielding Grid uses a horizontal-scroll "Fluid Grid" where position labels are sticky, and innings scroll horizontally.
- **Touch Targets:** A strict 48px minimum height for all interactive elements (buttons, toggles, chips) to accommodate usage in heat/humidity or while wearing coaching gear.
- **The Spacing Rhythm:** Based on a 4px baseline. Most components use 8px or 16px internal padding to maintain a tight, "instrument-panel" feel.
- **Dugout Print Mode:** A specialized layout breakpoint that removes all background colors and shadows, converting the layout into a 2-column fixed grid (Batting Order left, Fielding Grid right) optimized for 8.5x11 paper.

## Elevation & Depth

Visual hierarchy is established through **Tonal Layers** and **Strong Outlines** rather than complex shadows, ensuring the UI doesn't "wash out" under direct sunlight.

- **Level 0 (Surface):** The main background (`#F8F9FA`).
- **Level 1 (Cards):** Pure white background with a 1px solid border (`#E0E0E0`). No shadow.
- **Level 2 (Active/Floating):** Used for Bottom Sheets and the Bottom Navigation Bar. These use a very subtle, high-spread ambient shadow (10% opacity) to distinguish them from the background.
- **Interactive States:** Buttons use a solid "Press" effect where the background color darkens by 10%, rather than lifting, to simulate a tactile physical switch.

## Shapes

The shape language is **Soft (0.25rem)**. 

Sharp corners are avoided to keep the app feeling modern and accessible, but large radii (rounded/pill) are reserved only for status badges and chips. This "Soft" approach maintains the structural, rugged integrity of a management tool while providing enough modern polish to feel like a premium PWA. 

- **Buttons & Cards:** 4px radius.
- **Badges/Chips:** 16px (Pill) to distinguish them from structural elements.
- **Input Fields:** 4px radius with a 2px stroke when focused.

## Components

### Navigation
- **Bottom Bar:** The primary navigation for mobile. Uses 'Home Navy' background with white icons. Active state is indicated by a 4px 'Action Red' top border on the active tab.

### Roster & Cards
- **Player Cards:** Level 1 elevation. Includes an 'Active/Inactive' toggle in the top right.
- **Expandable Skills:** Tapping a card expands a nested grid of skill ratings. Use 1-5 star icons in 'Turf Green' for high ratings and 'Clay Orange' for low ratings.

### Status Badges
- **Position Badges:** Small pill-shaped containers with 'Data-Mono' text. 
- **Color Coding:** 
    - Green background: 4-5 stars (Starter).
    - Gray background: 2-3 stars (Secondary).
    - Red outline: < 2 stars (Safety Warning/Ineligible).

### Input & Controls
- **Bottom Sheets:** All editing (Game Parameters, Player Skills) occurs in a bottom-anchored sheet that covers 60-90% of the screen.
- **Drag-and-Drop Rows:** For Batting Order management. Use a "Grip" icon (6 dots) on the left side and a subtle gray highlight when an item is being dragged.

### The Fielding Grid
- **Matrix Cells:** High-contrast cells. The "Bench" row should be visually separated at the bottom of the grid with a light gray fill to distinguish it from field positions.
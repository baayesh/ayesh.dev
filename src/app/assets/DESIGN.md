---
name: Technical Performance Ethos
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#c7c4d7'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#908fa0'
  outline-variant: '#464554'
  surface-tint: '#c0c1ff'
  primary: '#c0c1ff'
  on-primary: '#1000a9'
  primary-container: '#8083ff'
  on-primary-container: '#0d0096'
  inverse-primary: '#494bd6'
  secondary: '#c0c1ff'
  on-secondary: '#292a60'
  secondary-container: '#42447b'
  on-secondary-container: '#b2b3f2'
  tertiary: '#ffb783'
  on-tertiary: '#4f2500'
  tertiary-container: '#d97721'
  on-tertiary-container: '#452000'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#e1e0ff'
  secondary-fixed-dim: '#c0c1ff'
  on-secondary-fixed: '#13144a'
  on-secondary-fixed-variant: '#404178'
  tertiary-fixed: '#ffdcc5'
  tertiary-fixed-dim: '#ffb783'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#703700'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  headline-xl:
    fontFamily: Lexend
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Lexend
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Lexend
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Roboto Flex
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Roboto Flex
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-sm:
    fontFamily: Roboto Flex
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.01em
  code-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base_unit: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  max-width: 1280px
---

## Brand & Style

This design system targets high-performance environments where clarity and speed are paramount. The personality is athletic yet technical, combining the readability of educational tools with the precision of developer software. 

The design style is **Corporate / Modern** with a lean toward **Minimalism**. It prioritizes high legibility and structural integrity. By utilizing a dark-first aesthetic, the system reduces eye strain during long sessions of deep work, creating a focused, "cockpit-like" atmosphere that feels both premium and functional.

## Colors

The palette is anchored by a deep Indigo primary, utilized for action states and brand signifiers. The background architecture uses a Slate-based neutral scale to maintain a sophisticated dark mode that avoids pure black, ensuring depth and better contrast ratios for the vibrant primary accents.

- **Primary (#6366f1):** Used for primary buttons, active icons, and focus states.
- **Neutral/Background (#0f172a):** The base canvas color.
- **Surface (#1e293b):** Used for cards, navigation bars, and elevated containers.
- **Text:** High-contrast white for primary content, mid-gray for metadata.

## Typography

The typographic hierarchy utilizes three distinct families to categorize information:
1.  **Lexend** is the primary driver for all headings and large display text. Its wide apertures and hyper-legible geometric forms provide a confident, modern voice.
2.  **Roboto Flex** handles all UI labels and body copy. Its mechanical yet friendly structure ensures high readability in dense data environments.
3.  **JetBrains Mono** is reserved strictly for technical data, code snippets, and monospaced values, providing clear character differentiation (e.g., 0 vs O).

Use tight tracking for large headings and standard tracking for body copy to maintain a professional, systematic appearance.

## Layout & Spacing

The design system employs a **Fixed Grid** model on desktop to maintain optimal line lengths for readability, transitioning to a **Fluid Grid** for mobile devices.

- **Grid:** 12-column layout for desktop; 4-column layout for mobile.
- **Rhythm:** An 8px linear scale derived from the 4px base unit. All padding and margins must be multiples of 8px (8, 16, 24, 32, 48, 64).
- **Alignment:** Consistent left-alignment for all content blocks to reinforce the systematic, technical feel. Gutters are kept wide at 24px to provide ample "breathing room" between complex data sets.

## Elevation & Depth

Depth is established through **Tonal Layers** and **Low-Contrast Outlines** rather than heavy shadows. This maintains the clean, "Saas" aesthetic.

- **Level 0:** Background (#0f172a).
- **Level 1:** Surface containers (#1e293b) with a 1px border (#334155).
- **Level 2:** Hover states or active modals, using a subtle Indigo-tinted shadow (0px 4px 12px rgba(99, 102, 241, 0.15)) to draw the eye without breaking the flat aesthetic.
- **Interactions:** Subtle brightness increases on surfaces (approx 5%) signal interactivity.

## Shapes

The shape language is **Soft (0.25rem)**. This subtle rounding takes the edge off the technicality of the design, making it feel approachable while remaining professional.

- **Standard Elements:** 4px radius for buttons, input fields, and small tags.
- **Containers:** 8px radius for cards and main UI panels.
- **Specialty:** Use 0px (sharp) only for dividers and separators to maintain structural rigor.

## Components

- **Buttons:** Primary buttons feature solid Indigo backgrounds with white Lexend bold text. Secondary buttons use an outline style with 1px slate borders.
- **Input Fields:** Darker than the surface level to create "wells," with a 1px border that glows Indigo on focus. Labels use Roboto Flex Medium in a smaller scale.
- **Chips:** Small, 4px rounded capsules with JetBrains Mono text for tags/filters to emphasize their technical nature.
- **Cards:** Defined by a 1px slate border and subtle padding (24px). Headings within cards should always be Lexend.
- **Data Lists:** Zebra-striping is avoided; use 1px horizontal dividers and 16px vertical padding for list items to maintain a lightweight feel.
- **Checkboxes:** Square with a 2px radius, filling with Indigo and a white checkmark when active.
---
name: Architectural Hardware Design System
colors:
  surface: '#fdf8f8'
  surface-dim: '#ddd9d8'
  surface-bright: '#fdf8f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f3f2'
  surface-container: '#f1edec'
  surface-container-high: '#ebe7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#444748'
  inverse-surface: '#313030'
  inverse-on-surface: '#f4f0ef'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#060607'
  on-primary: '#ffffff'
  primary-container: '#1f1f1f'
  on-primary-container: '#888686'
  inverse-primary: '#c8c6c5'
  secondary: '#7e5714'
  on-secondary: '#ffffff'
  secondary-container: '#fec97c'
  on-secondary-container: '#78520f'
  tertiary: '#070706'
  on-tertiary: '#ffffff'
  tertiary-container: '#201f1e'
  on-tertiary-container: '#898685'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1b1b1c'
  on-primary-fixed-variant: '#474746'
  secondary-fixed: '#ffddb1'
  secondary-fixed-dim: '#f2be72'
  on-secondary-fixed: '#291800'
  on-secondary-fixed-variant: '#624000'
  tertiary-fixed: '#e6e2df'
  tertiary-fixed-dim: '#c9c6c4'
  on-tertiary-fixed: '#1c1b1a'
  on-tertiary-fixed-variant: '#484645'
  background: '#fdf8f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Montserrat
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
---

## Brand & Style

This design system embodies the quiet confidence of a luxury architectural hardware showroom. The aesthetic is rooted in **Minimalism** with a focus on tactile luxury—where every pixel feels as intentional as a hand-forged brass handle. It prioritizes clarity, generous whitespace, and a high-end editorial feel to evoke feelings of permanence, craftsmanship, and professional reliability.

The target audience consists of architects, interior designers, and discerning homeowners. The emotional response should be one of "effortless precision." By utilizing a restrained color palette and structured typography, the UI recedes to allow high-resolution product photography to remain the focal point.

## Colors

The color palette is inspired by natural materials: stone, paper, and metal. 

- **Main Background (#F8F7F4):** A warm, gallery-inspired off-white that reduces eye strain and feels more "curated" than pure white.
- **Accent Gold (#B88A44):** Used sparingly for primary actions and key highlights. It represents the physical hardware (brass/bronze) and should never dominate the layout.
- **Surface Strategy:** Use the Secondary Background (#FFFFFF) for header navigations and modals to create a subtle lift against the main background.
- **Footer:** A deep, near-black (#1F1F1F) anchor provides a grounded conclusion to the page, contrasting with the airy nature of the content area.

## Typography

This system utilizes a pairing of **Montserrat** for structural hierarchy and **Inter** for functional communication. 

- **Headlines:** Use Montserrat Bold for all headings. The geometric nature of the font mirrors architectural blueprints.
- **Body:** Inter provides a high degree of legibility for technical specifications and long-form descriptions. 
- **Utility:** A "Label Caps" style is introduced for category tags and small accents, providing a rhythmic break from standard body text.
- **Scale:** Maintain generous line-heights (1.6x for body) to preserve the airy, minimalist feel.

## Layout & Spacing

The layout philosophy follows a **Fixed Grid** model on desktop, centering content within a 1280px container to ensure high-end photography doesn't become over-extended on ultra-wide monitors.

- **Rhythm:** An 8px/4px base grid ensures consistent vertical rhythm.
- **Whitespace:** Use "uncomfortably large" padding for section headers (minimum 120px on desktop) to signify premium positioning.
- **Mobile:** Transition to a single-column fluid layout with 20px side margins. Gutters should reduce to 16px to maximize screen real estate for product imagery.

## Elevation & Depth

Visual hierarchy is achieved through a combination of **Tonal Layering** and **Soft Shadows**. 

- **Shadows:** Avoid harsh, black shadows. Use a "Large Soft" shadow style: `0px 10px 30px rgba(31, 31, 31, 0.05)`. This creates the illusion of the element floating just above the surface, similar to a display case.
- **Borders:** Use thin (1px) borders in `#E5E7EB` to define containers. In a minimalist environment, these borders act as "hairlines" that provide structure without visual clutter.
- **Interaction:** On hover, cards should slightly lift—achieved by increasing the shadow spread and shifting the element -4px on the Y-axis.

## Shapes

The shape language is characterized by "Soft Precision." While the hardware itself may have sharp industrial edges, the UI container uses a **14px corner radius** to feel approachable and modern.

- **Standard Radius:** 14px for cards, input fields, and buttons.
- **Nested Elements:** Elements inside a 14px container (like an image within a card) should use a slightly smaller radius (10px) to maintain visual concentricity.
- **Icons:** Use thin-stroke, geometric icons that mirror the Montserrat font weight.

## Components

### Buttons
- **Primary:** Background `#B88A44`, Text `#FFFFFF`, 14px radius. No border. On hover, background shifts to `#A87932`.
- **Secondary:** Transparent background, 1px border `#1F1F1F`, Text `#1F1F1F`. 
- **Tertiary/Ghost:** Text `#1F1F1F` with a simple underline that expands from center on hover.

### Cards
- **Product Card:** Background `#FCFCFB`, 14px radius, 1px border `#E5E7EB`. Images should have a subtle 5% grey overlay if they have white backgrounds to ensure they don't bleed into the card.

### Input Fields
- **Text Inputs:** Background `#FFFFFF`, 1px border `#E5E7EB`, 14px radius. Focus state: Border changes to `#B88A44`.
- **Labels:** Use "Label Caps" typography style above the input.

### Additional Elements
- **Breadcrumbs:** Use `#5F6368` (Secondary Text) with a simple `/` separator.
- **Badges:** Small, high-contrast labels for "New" or "In Stock" using `#1F1F1F` background and `#E5E5E5` text.
- **Modals:** Centered, 24px padding, 14px radius, with a backdrop blur of 10px to maintain context of the showroom floor behind the focus area.
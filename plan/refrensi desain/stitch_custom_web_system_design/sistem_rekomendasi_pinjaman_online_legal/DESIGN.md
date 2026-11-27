---
name: Sistem Rekomendasi Pinjaman Online Legal
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#43474d'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#74777e'
  outline-variant: '#c3c6ce'
  surface-tint: '#49607c'
  primary: '#001428'
  on-primary: '#ffffff'
  primary-container: '#0f2942'
  on-primary-container: '#7991af'
  inverse-primary: '#b0c9e8'
  secondary: '#1d4ed8'
  on-secondary: '#ffffff'
  secondary-container: '#4069f2'
  on-secondary-container: '#fffbff'
  tertiary: '#00170c'
  on-tertiary: '#ffffff'
  tertiary-container: '#002e1d'
  on-tertiary-container: '#00a270'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d1e4ff'
  primary-fixed-dim: '#b0c9e8'
  on-primary-fixed: '#011d35'
  on-primary-fixed-variant: '#314863'
  secondary-fixed: '#dce1ff'
  secondary-fixed-dim: '#b7c4ff'
  on-secondary-fixed: '#001551'
  on-secondary-fixed-variant: '#0039b5'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  title-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  title-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.02em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

This design system establishes a **Corporate / Modern** aesthetic tailored for a Indonesian Fintech and RegTech web application. It balances institutional authority with approachable clarity, helping everyday borrowers, financial analysts, and compliance officers verify OJK-licensed lenders and compare legal online loan products with confidence.

- **Brand Personality:** Authoritative, transparent, objective, and protective. The interface communicates regulatory rigor without feeling cold or bureaucratic.
- **Target Audience:** Indonesian consumers seeking safe online loans, alongside compliance teams and financial advisors auditing lender legality.
- **Emotional Response:** Trust, relief, and clarity. Users navigating complex financial terms (interest rates, tenors, OJK registration numbers) should feel immediately grounded and protected from predatory or illegal lenders.
- **Design Style:** Clean minimalism paired with structured corporate hierarchy. High-legibility surfaces, crisp 1px borders, and disciplined use of semantic color ensure that verification statuses and financial figures stand out unmistakably.

## Colors

The palette is anchored in **light mode** to maximize readability for data-dense financial tables, regulatory documents, and comparison matrices.

- **Primary (`#0F2942`):** Deep trustworthy navy blue used for primary navigation, key headers, and high-emphasis text, conveying institutional stability.
- **Secondary (`#1D4ED8`):** OJK-inspired royal blue reserved for primary interactive actions, active states, links, and focus rings.
- **Neutral Surfaces:** A cool slate canvas (`#F8FAFC`) paired with pure white (`#FFFFFF`) elevated cards and subtle `#E2E8F0` borders to separate content cleanly without visual noise.
- **Semantic Status Colors:**
  - **Legal / Verified (`#10B981`):** Emerald green for OJK-licensed badges, verified checkmarks, and safe-to-proceed indicators.
  - **Warning (`#F59E0B`):** Amber for pending verifications, high-interest cautions, and expiring licenses.
  - **Illegal / Suspicious (`#EF4444`):** Crimson red for unlicensed entities, OJK blacklist alerts, and critical form validation errors.

## Typography

This design system pairs **Plus Jakarta Sans** for headings with **Inter** for body copy, data tables, and UI labels.

- **Headlines (`Plus Jakarta Sans`):** Provides a modern, approachable geometric warmth that softens the rigidity of financial compliance while maintaining crisp authority.
- **Body & UI (`Inter`):** Engineered for high legibility at small sizes in dense tables, loan terms, and form inputs.
- **Tabular Numerals:** All financial figures—including Indonesian Rupiah (`Rp`) amounts, interest percentages (`%`), loan tenors, and OJK registration numbers—must use `font-variant-numeric: tabular-nums` so columns align vertically and remain easy to scan.
- **Responsive Scaling:** On mobile viewports, `headline-lg` scales down to `headline-lg-mobile` (`24px`) to preserve vertical rhythm and prevent awkward line wrapping.

## Layout & Spacing

The application uses a **12-column fluid grid** paired with a persistent left sidebar on desktop viewports, ensuring structured alignment for financial dashboards, comparison tables, and verification forms.

- **Grid & Rhythm:** A `1.5rem` (24px) gutter separates columns, while `2rem` (32px) outer margins frame the main content canvas. Internal component spacing follows a strict 4px/8px base rhythm (`space-xs` through `space-xl`).
- **Desktop (`>= 1024px`):** Persistent 240px–260px sidebar navigation on the left, with the 12-column fluid grid occupying the remaining viewport. Metric cards typically span 3 or 4 columns; data tables span 12 columns.
- **Tablet (`768px – 1023px`):** Sidebar collapses into a toggleable drawer. Outer margins tighten to `1.5rem` (24px), and 4-column metric rows reflow into a 2x2 grid.
- **Mobile (`< 768px`):** Single-column stacked layout with `1rem` (16px) outer margins and `1rem` gutters. Data tables convert into horizontally scrollable containers or stacked summary cards.

## Elevation & Depth

This design system relies on **low-contrast outlines** and subtle **tonal layers** rather than heavy drop shadows, keeping the interface flat, crisp, and print-ready for exportable compliance reports.

- **Surface Hierarchy:** The base canvas uses `#F8FAFC`, while primary content containers, metric cards, and tables sit on `#FFFFFF` with a `1px solid #E2E8F0` border.
- **Interactive & Floating Elements:** Dropdown menus, tooltips, and modal dialogs use a `#FFFFFF` surface with a `1px solid #E2E8F0` border paired with a subtle, diffused ambient shadow (`0 4px 12px rgba(15, 41, 66, 0.08)`) to establish clear layering without visual heaviness.

## Shapes

A **Soft (`1`)** roundedness level (`0.25rem` / 4px base, `0.5rem` / 8px for cards and containers, `0.75rem` / 12px for large modals) strikes the right balance between modern fintech friendliness and regulatory precision.

- **Cards & Tables:** Use `0.5rem` (8px) corner radius to feel structured and organized.
- **Inputs & Buttons:** Use `0.375rem` (6px) to `0.5rem` (8px) for clean, clickable targets.
- **Status Badges & Chips:** Use full pill rounding (`9999px`) to visually distinguish OJK verification tags from rectangular data containers.

## Components

All components adhere to the light-mode surface tokens, `Inter` / `Plus Jakarta Sans` typography, and semantic status palette.

- **Sidebar Navigation:** Fixed left rail on `#FFFFFF` with a `1px solid #E2E8F0` right border. Active items feature a `#EFF6FF` tinted background, `#1D4ED8` text/icon, and a `3px` left accent bar.
- **Buttons:**
  - *Primary:* `#1D4ED8` background, `#FFFFFF` text, `0.5rem` radius, `0.5rem 1rem` padding. Hover darkens to `#1E40AF`.
  - *Secondary:* `#FFFFFF` background, `#0F2942` text, `1px solid #E2E8F0` border.
  - *Destructive:* `#EF4444` background for reporting illegal lenders or critical actions.
- **Status Badges & Chips:** Pill-shaped (`9999px`) with `label-sm` typography and a `1px` tinted border.
  - *Legal / Verified:* `#ECFDF5` background, `#065F46` text, `#10B981` dot/icon.
  - *Warning:* `#FFFBEB` background, `#92400E` text, `#F59E0B` dot/icon.
  - *Illegal / Suspicious:* `#FEF2F2` background, `#991B1B` text, `#EF4444` dot/icon.
- **Financial Metric Cards:** `#FFFFFF` surface, `1px solid #E2E8F0` border, `0.5rem` radius, `1.5rem` padding. Displays a `label-md` title, a large `headline-md` figure in tabular numerals (`Rp` or `%`), and an optional trend or OJK compliance indicator.
- **Data Tables:** Clean horizontal `1px solid #E2E8F0` row dividers, `#F8FAFC` sticky header row with `label-sm` uppercase-optional headers, and generous `0.75rem 1rem` cell padding. All numeric columns right-align with `tabular-nums`.
- **Form Inputs & Validation:** `#FFFFFF` background, `1px solid #CBD5E1` border, `0.375rem` radius. Focus state applies a `2px` `#1D4ED8` ring. Error states switch the border to `#EF4444` with an inline `#EF4444` helper message below.
- **Checkboxes & Radio Buttons:** `1px solid #CBD5E1` border, `#1D4ED8` fill when checked, with clear `label-lg` labels.
- **Exportable Report Layouts:** Print-optimized `#FFFFFF` containers with high-contrast `#0F2942` headers, OJK verification timestamps, and clean tabular summaries that hide interactive navigation chrome when exported to PDF.
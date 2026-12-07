# Rules

## Naming
- R-01 Components are PascalCase in code and in Figma (`Button`).
- R-02 The Figma kit's variant names are the source of truth. React props follow them (`variant`, `size`, and so on). Where Figma encodes a state as a variant value (`State=disabled`, `Size=default`), the React prop is `disabled` or `size` with a documented mapping in `figma/names.json`.
- R-03 Token names follow shadcn/ui and are the same in the spec, CSS, Tailwind and Figma. Figma Primitives use slashes (`color/slate/950`), code uses dashes (`--color-slate-950`).

## Component API
- R-04 Common props: `variant`, `size`, `disabled`, `className`. Same name means same meaning everywhere.
- R-05 Sizes are `sm`, `md`, `lg`. Default `md` (Figma `Size=default`). Button also has `icon`, a square size for icon-only actions.
- R-06 Every component forwards `ref` and passes extra props to its root. On form fields these go to the control itself, not the wrapper around its label.

## Styling
- R-07 Only token-backed classes. No raw colors, no `dark:`.
- R-08 Control borders use `border-input`. It must reach 3:1 against the background (open issue OI-01 in `spec/tokens/color.md`). `border` is decorative only. Checkbox and Radio use `border-primary`, as drawn in Figma (D-13).
- R-09 Motion respects `prefers-reduced-motion`.

## Accessibility
- R-10 Text contrast at least 4.5:1; large text and UI parts at least 3:1, in both themes.
- R-11 Every interactive part is reachable and operable by keyboard, with a visible focus ring (`ring-ring`).
- R-12 Touch targets at least 24x24 CSS px (WCAG 2.2), 44 preferred on touch.
- R-13 Every control has an accessible name.

## International
- R-14 No hard-coded user-facing strings; text comes from props.
- R-15 Layout uses logical properties (`ps-`, `me-`) so right-to-left works.

## Checks (what "done" means)
SPEC, TOK, CON, A11Y, EVAL, THEME, FIG, PKG, VIS, INT as listed in the plan.

# Progress

Figma `Progress` (`2641:182`). Behavior: `@ui-sdk/react/progress`.

## Props
`value` (0 to `max`, default max 100), `max`, `getValueLabel`, `className`, `ref`. A name is required: `aria-label` or `aria-labelledby`.
Figma `Progress=none/some/full` is just the value. Figma draws no "unknown length" state, so there is none.

## Look
Height spacing 4, fully rounded, track `secondary`, fill `primary`. Fills from the start edge, so it mirrors in right-to-left. No motion.

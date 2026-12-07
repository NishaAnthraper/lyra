# Calendar

Figma `Calendar` (`2680:343`), `Days` (`2681:469`). Behavior: `@ui-sdk/react/calendar`.

## Props
`mode` (`single`, `range`, `multiple`), `value`, `defaultValue`, `onValueChange`, `min`, `max`, `locale`. Dates are strings like `2026-03-13`. Name it with `aria-label`.

## Look and states
Figma `Days`: `current` is a chosen date (`primary`); `selected` is a day inside a range (`muted`, square); `hover` is `muted`; `disabled` 30%. Today is underlined (D-25).

## Known gap
OI-05.

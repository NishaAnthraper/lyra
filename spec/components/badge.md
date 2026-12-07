# Badge

Figma `Badge` (`620:965`). A status label, not a control. No behavior needed.

## Props
`variant`: `default`, `secondary`, `destructive`, `outline` (default `default`). `children` is Figma `Badge Text`. `className`, `ref`, other span props.

## Look
Corner `radius`, padding spacing 2 and 0.5, text xs (12) semibold. Fill and edge match the variant color with its `-foreground` text; `outline` has a `border` edge and `foreground` text.

## States
No hover (D-17). Figma `State=hover` is not built.

## Accessibility
Not focusable. Do not rely on color alone: the text says what the status is.

# Alert

Figma `Alert` (`628:2411`).

## Props
`variant`: `default`, `destructive`. `title` (Figma `Title`), `children` (Figma `Description`), `icon` (Figma `Icon`; defaults to the info circle), `announce`, `className`, `ref`.

## Look
Corner `radius`, padding spacing 4, gap spacing 3. Title base (16) medium, description sm. `default`: `background`, `border` edge, `foreground`. `destructive`: `destructive` edge and text.

## Accessibility
Silent by default (D-19). `announce` adds `role="alert"` for messages that appear after an action. The icon is hidden from screen readers.

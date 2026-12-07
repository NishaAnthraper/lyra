# Avatar

Figma `Avatar` (`625:2343`). Behavior: `@ui-sdk/react/avatar`.

## Props
`name` (required; what screen readers hear), `initials` (required; Figma `Avatar Text`), `src` (Figma `Type=image`), `className`, `ref`.
When the name is already written beside it, pass `name=""` so it is not read twice.

## Look
spacing 10 circle, fill `muted`, initials `foreground` text sm semibold. The image fills the circle. Initials show while it loads or if it fails.

# Radio

Figma `Radio` (`2630:324`). Behavior: `@ui-sdk/react/radio`.

## Parts
- `RadioGroup`: `label`, `helpText`, `errorMessage`, `value`, `defaultValue`, `onValueChange`, `disabled`. Needs `label`, `aria-label` or `aria-labelledby`. Figma `Radio Group` (`6637:986`); radios stack with spacing 2, label and messages spacing 1.
- `Radio`: `value`, `label`, `disabled`. Figma `Label Text` is `label`; `Checked` follows the group's value.

## Look
spacing 4 circle, edge `primary`, dot `primary` (spacing 2.5). Gap to label spacing 2. Disabled: row at 50%. Press area at least 24px.
Keyboard focus: 2px `ring` outline with 2px gap (D-08), Figma `State=focus`. No motion.

## Accessibility
Tab enters the group; arrow keys move and select.

Error state: Figma `State=error`, a `destructive` edge.

# Textarea

Figma `Textarea` (`2630:218`) and `Textarea Group` (`2820:1868`). Behavior: `@ui-sdk/react/textarea` inside `field`.

## Shared field behavior (D-12, D-14)
| Prop | Meaning |
|---|---|
| `label` | Visible name. Pressing it reaches the control. |
| `helpText` | Muted line that describes the control. |
| `errorMessage` | Marks the field invalid and shows this message. Without it, the browser's own message appears after a failed submit. |
| `disabled` | Control at 50%, label at 70%. |

A name is required: `label`, `aria-label`, `aria-labelledby`, or an `id` that a `Label` points to.
`ref`, `className` and other props go to the control (R-06).

## Look
As Input, minimum height spacing 20, resizable downwards with the browser's own handle. `autoResize` from UI SDK grows it with the text.
Keyboard focus: 2px `ring` outline with 2px gap (D-08), Figma `State=focus`. No motion.

## Known gap
OI-01: the edge is below 3:1.

Error state: Figma `State=error`, a `destructive` edge.

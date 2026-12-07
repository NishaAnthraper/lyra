# Checkbox

Figma `Checkbox` (`2629:162`) and `Checkbox Group` (`2820:1848`, one box with a label). Behavior: `@ui-sdk/react/checkbox`.

## Shared field behavior (D-12, D-14)
| Prop | Meaning |
|---|---|
| `label` | Visible name. Pressing it reaches the control. |
| `helpText` | Muted line that describes the control. |
| `errorMessage` | Marks the field invalid and shows this message. Without it, the browser's own message appears after a failed submit. |
| `disabled` | Control at 50%, label at 70%. |

A name is required: `label`, `aria-label`, `aria-labelledby`, or an `id` that a `Label` points to.
`ref`, `className` and other props go to the control (R-06).

`checked`, `defaultChecked`, `onCheckedChange` are true or false. Figma draws no partly-checked state, so there is none.

## Look
spacing 4 square, corner `radius-sm`, edge `primary`, fill `background`; checked fill `primary` with a `primary-foreground` tick (spacing 3). Gap to label spacing 2. The press area is larger than the box, at least 24px (R-12).
Keyboard focus: 2px `ring` outline with 2px gap (D-08), Figma `State=focus`. No motion.

Error state: Figma `State=error`, a `destructive` edge.

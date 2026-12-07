# Switch

Figma `Switch` (`2657:235`) and `Switch Group` (`2820:1867`). Behavior: `@ui-sdk/react/switch`.

## Shared field behavior (D-12, D-14)
| Prop | Meaning |
|---|---|
| `label` | Visible name. Pressing it reaches the control. |
| `helpText` | Muted line that describes the control. |
| `errorMessage` | Marks the field invalid and shows this message. Without it, the browser's own message appears after a failed submit. |
| `disabled` | Control at 50%, label at 70%. |

A name is required: `label`, `aria-label`, `aria-labelledby`, or an `id` that a `Label` points to.
`ref`, `className` and other props go to the control (R-06).

`checked` (Figma `Checked=on/off`), `defaultChecked`, `onCheckedChange`.

## Look
Track spacing 11 by 6, knob spacing 5 in `background` with `shadow-lg`. Off `input`, on `primary`. Gap to label spacing 3. Mirrors in right-to-left. Disabled at 50% (Figma `Disabled=true`).
Keyboard focus: 2px `ring` outline with 2px gap (D-08), Figma `State=focus`. No motion.

## Known gap
OI-01: the off track and its knob are below 3:1.

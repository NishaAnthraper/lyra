# Input

Figma `Input` (`2630:194`) and `Input Group` (`2820:1838`). Behavior: `@ui-sdk/react/input` inside `field`.

## Shared field behavior (D-12, D-14)
| Prop | Meaning |
|---|---|
| `label` | Visible name. Pressing it reaches the control. |
| `helpText` | Muted line that describes the control. |
| `errorMessage` | Marks the field invalid and shows this message. Without it, the browser's own message appears after a failed submit. |
| `disabled` | Control at 50%, label at 70%. |

A name is required: `label`, `aria-label`, `aria-labelledby`, or an `id` that a `Label` points to.
`ref`, `className` and other props go to the control (R-06).

## Figma mapping
`State=default/filled` is the empty or filled field, not a prop. `Input Text` is `defaultValue` (or `placeholder` when empty).

## Look
Height spacing 10, padding spacing 3 and 2, corner `radius-md`, fill `background`, edge `input`, text sm `foreground`, placeholder `muted-foreground`. Group gap spacing 1. Invalid edge `destructive`.
Keyboard focus: 2px `ring` outline with 2px gap (D-08), Figma `State=focus`. No motion.

## Known gap
OI-01: the edge is below 3:1.

Error state: Figma `State=error`, a `destructive` edge.

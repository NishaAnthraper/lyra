# Dialog

Figma `Dialog` (`2733:1762`). Behavior: `@ui-sdk/react/dialog`.

Triggers and close parts are unstyled: pass a Lyra Button with `render={<Button />}`.

## Parts
`Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `DialogClose`. Anything between header and footer is Figma `Main`.
`DialogContent` requires `closeLabel`, the spoken name of the X button.

## Look
spacing 128 (512) wide, padding and gap as Figma (6 and 4), `background`, `border` edge, corner `radius`, `shadow-lg`, `overlay` behind. Title lg semibold; description sm `muted-foreground`. Footer aligns to the end.
The X is a 16 icon at 70% inside a spacing 6 (24) target (R-12).

## Behavior
Focus moves in and is trapped; Escape or a press outside closes; focus returns to the trigger. Long content scrolls.

## Motion
D-22: 200ms fade. Off for people who prefer reduced motion.

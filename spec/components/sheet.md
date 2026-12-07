# Sheet

Figma `Sheet` (`2774:777`). Behavior: `@ui-sdk/react/drawer`.

Triggers and close parts are unstyled: pass a Lyra Button with `render={<Button />}`.

## Parts
`Sheet`, `SheetTrigger`, `SheetContent` (requires `closeLabel`), `SheetHeader`, `SheetTitle`, `SheetDescription`, `SheetFooter`, `SheetClose`.
`Sheet` takes `side`: `end` (default), `start`, `top`, `bottom` (D-21).

## Look
spacing 112 (448) wide and full height on the sides; full width on top and bottom. Padding spacing 6, `background`, `shadow-lg`, no corners, `overlay` behind.

## Behavior
As Dialog. Can also be swiped back to its edge.

## Motion
D-22: 200ms fade. Off for people who prefer reduced motion.

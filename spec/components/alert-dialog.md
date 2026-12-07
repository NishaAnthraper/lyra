# Alert Dialog

Figma `Alert Dialog` (`2672:1526`). Behavior: `@ui-sdk/react/alert-dialog`.

Triggers and close parts are unstyled: pass a Lyra Button with `render={<Button />}`.

## Parts
`AlertDialog`, `AlertDialogTrigger`, `AlertDialogContent`, `AlertDialogHeader`, `AlertDialogTitle`, `AlertDialogDescription`, `AlertDialogFooter`, `AlertDialogClose` (one per answer).

## Look
As Dialog, but no X and no shadow (as Figma), header gap spacing 2.

## Behavior
A question that needs an answer: a press outside does nothing. Focus starts on the first answer, so put Cancel first.

## Motion
D-22: 200ms fade. Off for people who prefer reduced motion.

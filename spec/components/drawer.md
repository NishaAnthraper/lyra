# Drawer

Figma `Drawer` (`2786:1030`). Behavior: `@ui-sdk/react/drawer`.

Triggers and close parts are unstyled: pass a Lyra Button with `render={<Button />}`.

## Parts
`Drawer`, `DrawerTrigger`, `DrawerContent`, `DrawerHeader`, `DrawerTitle`, `DrawerDescription`, `DrawerFooter`, `DrawerClose`. Always from the bottom.

## Look
Full width, top corners `radius`, content column spacing 80 (320) wide and centered. Handle spacing 25 by 2 in `muted`. Header centered. Footer stacks full-width buttons, main action first.

## Behavior
As Dialog. Swipe down to close. The handle is decoration; keyboard users close with Escape or a button.

## Motion
D-22: 200ms fade. Off for people who prefer reduced motion.

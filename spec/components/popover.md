# Popover

Figma `Popover` (`2782:1741`). Behavior: `@ui-sdk/react/popover`.

Triggers and close parts are unstyled: pass a Lyra Button with `render={<Button />}`.

## Parts
`Popover`, `PopoverTrigger`, `PopoverContent`, `PopoverHeader`, `PopoverTitle`, `PopoverDescription`, `PopoverClose`. Give every popover a `PopoverTitle` or `aria-label`.
`PopoverContent` takes `side` and `align`.

## Look
spacing 72 (288) wide, padding and gap spacing 4, `popover`, `border` edge, corner `radius` minus 2, `shadow-md`. Title base medium, description sm `muted-foreground`.

## Motion
D-22: 200ms fade. Off for people who prefer reduced motion.

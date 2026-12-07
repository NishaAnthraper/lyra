# Menus: Dropdown Menu, Context Menu, Menubar

Figma `Dropdown Menu` (`2756:1962`), `Context Menu` (`2759:2306`), `Menubar` (`2760:2489`), `Menu Item` (`2740:597`). Behavior: `@ui-sdk/react/menu` and `menubar`.

## Parts
Openers: `DropdownMenu` + `DropdownMenuTrigger`; `ContextMenu` + `ContextMenuTrigger`; `Menubar` (requires a name) + `MenubarMenu` + `MenubarTrigger`.
Shared inside: `MenuContent`, `MenuItem` (`icon`, `shortcut`, `inset`), `MenuCheckboxItem`, `MenuRadioGroup`, `MenuRadioItem`, `MenuGroup`, `MenuLabel` (inside a `MenuGroup`, `inset`), `MenuSeparator`, `MenuSub`, `MenuSubTrigger`, `MenuSubContent`.
Figma's `Scroll Up/Down` and `Command Header` states belong to Select and Command.

## Look
Panel spacing 56 wide, padding 1, `popover`, `border` edge, corner `radius` minus 2, `shadow-md`. Items spacing 8 tall, sm, corner xs. Shortcut xs at 60%. Disabled 50%.
The current item is tinted `accent`; from the keyboard it also gets a `ring` outline, drawn inside the item because the panel is tight (D-23).
Figma `Menu Item` property `Highlight=none/pointer/keyboard` shows this. It has no code prop; it happens as people use the menu.

## Accessibility
Give the context menu area `tabIndex={0}` so Shift+F10 opens it from the keyboard. Do not make a context menu the only way to reach an action.

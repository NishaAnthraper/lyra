// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2756-1962
// source=src/components/menu.tsx
// component=DropdownMenu
import figma from "figma"

const instance = figma.selectedInstance


export default {
  id: "dropdown-menu",
  imports: ['import { Button, DropdownMenu, DropdownMenuTrigger, MenuContent, MenuItem } from "lyra-kit"'],
  example: figma.code`<DropdownMenu>\n  <DropdownMenuTrigger render={<Button />}>Open</DropdownMenuTrigger>\n  <MenuContent>\n    <MenuItem>Label</MenuItem>\n  </MenuContent>\n</DropdownMenu>`,
  metadata: { nestable: true },
}

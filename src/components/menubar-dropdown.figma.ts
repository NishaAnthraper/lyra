// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2760-2658
// source=src/components/menu.tsx
// component=MenuContent
import figma from "figma"

const instance = figma.selectedInstance


export default {
  id: "menubar-dropdown",
  imports: ['import { MenuContent, MenuItem } from "lyra-kit"'],
  example: figma.code`<MenuContent>\n  <MenuItem>Label</MenuItem>\n</MenuContent>`,
  metadata: { nestable: true },
}

// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2760-2489
// source=src/components/menu.tsx
// component=Menubar
import figma from "figma"

const instance = figma.selectedInstance


export default {
  id: "menubar",
  imports: ['import { MenuContent, MenuItem, Menubar, MenubarMenu, MenubarTrigger } from "lyra-kit"'],
  example: figma.code`<Menubar aria-label="Application">\n  <MenubarMenu>\n    <MenubarTrigger>File</MenubarTrigger>\n    <MenuContent>\n      <MenuItem>Label</MenuItem>\n    </MenuContent>\n  </MenubarMenu>\n</Menubar>`,
  metadata: { nestable: true },
}

// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2759-2306
// source=src/components/menu.tsx
// component=ContextMenu
import figma from "figma"

const instance = figma.selectedInstance


export default {
  id: "context-menu",
  imports: ['import { ContextMenu, ContextMenuTrigger, MenuContent, MenuItem } from "lyra-kit"'],
  example: figma.code`<ContextMenu>\n  <ContextMenuTrigger tabIndex={0}>Right-click area</ContextMenuTrigger>\n  <MenuContent aria-label="Actions">\n    <MenuItem>Label</MenuItem>\n  </MenuContent>\n</ContextMenu>`,
  metadata: { nestable: true },
}

// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2760-2484
// source=src/components/menu.tsx
// component=MenubarTrigger
import figma from "figma"

const instance = figma.selectedInstance
const label = instance.getString("Label")

export default {
  id: "menubar-trigger",
  imports: ['import { MenubarTrigger } from "lyra-kit"'],
  example: figma.code`<MenubarTrigger>${label}</MenubarTrigger>`,
  metadata: { nestable: true },
}

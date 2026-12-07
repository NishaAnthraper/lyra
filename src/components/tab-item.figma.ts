// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2737-526
// source=src/components/tabs.tsx
// component=TabsTab
import figma from "figma"

const instance = figma.selectedInstance
const selected = instance.getEnum("Selected", { on: true, off: false })

export default {
  id: "tab-item",
  imports: ['import { TabsTab } from "lyra-kit"'],
  example: figma.code`<TabsTab value="${selected ? "selected" : "other"}">Label</TabsTab>`,
  metadata: { nestable: true },
}

// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2737-551
// source=src/components/tabs.tsx
// component=Tabs
import figma from "figma"

const instance = figma.selectedInstance


export default {
  id: "tabs",
  imports: ['import { Tabs, TabsList, TabsPanel, TabsTab } from "lyra-kit"'],
  example: figma.code`<Tabs defaultValue="one">\n  <TabsList aria-label="Sections">\n    <TabsTab value="one">First</TabsTab>\n    <TabsTab value="two">Second</TabsTab>\n  </TabsList>\n  <TabsPanel value="one">First panel</TabsPanel>\n  <TabsPanel value="two">Second panel</TabsPanel>\n</Tabs>`,
  metadata: { nestable: true },
}

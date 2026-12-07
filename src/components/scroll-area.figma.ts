// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2823-2172
// source=src/components/scroll-area.tsx
// component=ScrollArea
import figma from "figma"

const instance = figma.selectedInstance
const orientation = instance.getEnum("Orientation", { Vertical: "", Horizontal: ' orientation="horizontal"' })

export default {
  id: "scroll-area",
  imports: ['import { ScrollArea } from "lyra-kit"'],
  example: figma.code`<ScrollArea aria-label="Name this region"${orientation} className="h-48">\n  Content\n</ScrollArea>`,
  metadata: { nestable: true },
}

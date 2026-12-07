// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2727-1705
// source=src/components/separator.tsx
// component=Separator
import figma from "figma"

const instance = figma.selectedInstance
const orientation = instance.getEnum("Orientation", { horizontal: "horizontal", vertical: "vertical" })

export default {
  id: "separator",
  imports: ['import { Separator } from "lyra-kit"'],
  example: figma.code`<Separator${orientation === "vertical" ? ' orientation="vertical"' : ""} />`,
  metadata: { nestable: true },
}

// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2695-453
// source=src/components/select.tsx
// component=Select
import figma from "figma"

const instance = figma.selectedInstance
const text = instance.getString("Placeholder")

export default {
  id: "select",
  imports: ['import { Select, SelectItem } from "lyra-kit"'],
  example: figma.code`<Select aria-label="Name this field" placeholder="${text}">\n  <SelectItem value="one">Option</SelectItem>\n</Select>`,
  metadata: { nestable: true },
}

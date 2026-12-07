// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2704-1730
// source=src/components/select.tsx
// component=Select
import figma from "figma"

const instance = figma.selectedInstance


export default {
  id: "select-dropdown",
  imports: ['import { SelectGroup, SelectItem, SelectLabel } from "lyra-kit"'],
  example: figma.code`<SelectGroup>\n  <SelectLabel>Group</SelectLabel>\n  <SelectItem value="one">Option</SelectItem>\n</SelectGroup>`,
  metadata: { nestable: true },
}

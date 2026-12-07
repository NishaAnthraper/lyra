// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2764-3195
// source=src/components/combobox.tsx
// component=Combobox
import figma from "figma"

const instance = figma.selectedInstance
const text = "Choose"

export default {
  id: "combobox",
  imports: ['import { Combobox } from "lyra-kit"'],
  example: figma.code`<Combobox\n  label="Label"\n  options={[{ value: "one", label: "Option" }]}\n  placeholder="${text}"\n  searchLabel="Search"\n  emptyMessage="Nothing found."\n/>`,
  metadata: { nestable: true },
}

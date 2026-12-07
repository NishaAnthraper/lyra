// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2629-162
// source=src/components/checkbox.tsx
// component=Checkbox
import figma from "figma"

const instance = figma.selectedInstance
const disabled = instance.getEnum("Disabled", { false: false, true: true })
const checked = instance.getEnum("Checked", { false: false, true: true })

export default {
  id: "checkbox",
  imports: ['import { Checkbox } from "lyra"'],
  example: figma.code`<Checkbox aria-label="Describe the choice"${checked ? " defaultChecked" : ""}${disabled ? " disabled" : ""} />`,
  metadata: { nestable: true },
}

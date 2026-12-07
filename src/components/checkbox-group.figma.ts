// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2820-1848
// source=src/components/checkbox.tsx
// component=Checkbox
import figma from "figma"

const instance = figma.selectedInstance
const control = instance.findInstance("Checkbox")
const labelLayer = instance.findInstance("Label Text")

const label = labelLayer.type === "INSTANCE" ? labelLayer.getString("Label Text") : ""
const checked = control.type === "INSTANCE" && control.getEnum("Checked", { false: false, true: true })

export default {
  id: "checkbox-group",
  imports: ['import { Checkbox } from "lyra-kit"'],
  example: figma.code`<Checkbox label="${label}"${checked ? " defaultChecked" : ""} />`,
  metadata: { nestable: true },
}

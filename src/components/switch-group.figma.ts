// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2820-1867
// source=src/components/switch.tsx
// component=Switch
import figma from "figma"

const instance = figma.selectedInstance
const control = instance.findInstance("Switch")
const labelLayer = instance.findInstance("Label Text")

const label = labelLayer.type === "INSTANCE" ? labelLayer.getString("Label Text") : ""
const checked = control.type === "INSTANCE" && control.getEnum("Checked", { on: true, off: false })

export default {
  id: "switch-group",
  imports: ['import { Switch } from "lyra-kit"'],
  example: figma.code`<Switch label="${label}"${checked ? " defaultChecked" : ""} />`,
  metadata: { nestable: true },
}

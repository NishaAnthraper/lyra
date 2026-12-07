// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2820-1849
// source=src/components/select.tsx
// component=Select
import figma from "figma"

const instance = figma.selectedInstance
const withHelp = instance.getEnum("Variant", { Default: false, "With Help Text": true })
const labelLayer = instance.findInstance("Label Text")
const helpLayer = instance.findText("Help Text")
const label = labelLayer.type === "INSTANCE" ? labelLayer.getString("Label Text") : ""
const help = withHelp && helpLayer.type === "TEXT" ? ` helpText="${helpLayer.textContent}"` : ""

export default {
  id: "select-group",
  imports: ['import { Select, SelectItem } from "lyra-kit"'],
  example: figma.code`<Select label="${label}"${help}>\n  <SelectItem value="one">Option</SelectItem>\n</Select>`,
  metadata: { nestable: true },
}

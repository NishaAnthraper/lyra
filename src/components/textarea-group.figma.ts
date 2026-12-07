// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2820-1868
// source=src/components/textarea.tsx
// component=Textarea
import figma from "figma"

const instance = figma.selectedInstance
const withHelp = instance.getEnum("Variant", { Default: false, "With Help Text": true })
const labelLayer = instance.findInstance("Label Text")
const field = instance.findInstance("Textarea")
const helpLayer = instance.findText("Help Text")

const label = labelLayer.type === "INSTANCE" ? labelLayer.getString("Label Text") : ""
const filled = field.type === "INSTANCE" && field.getEnum("State", { default: false, filled: true })
const disabled = field.type === "INSTANCE" && field.getEnum("Disabled", { false: false, true: true })
const text = field.type === "INSTANCE" ? field.getString("Input Text") : ""
const attribute = filled ? "defaultValue" : "placeholder"
const help = withHelp && helpLayer.type === "TEXT" ? ` helpText="${helpLayer.textContent}"` : ""

export default {
  id: "textarea-group",
  imports: ['import { Textarea } from "lyra"'],
  example: figma.code`<Textarea label="${label}" ${attribute}="${text}"${help}${disabled ? " disabled" : ""} />`,
  metadata: { nestable: true },
}

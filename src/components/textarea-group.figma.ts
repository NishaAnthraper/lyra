// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2820-1868
// source=src/components/textarea.tsx
// component=Textarea
import figma from "figma"

const instance = figma.selectedInstance
const withHelp = instance.getEnum("Variant", { Default: false, "With Help Text": true, "With Error": false })
const withError = instance.getEnum("Variant", { Default: false, "With Help Text": false, "With Error": true })
const labelLayer = instance.findInstance("Label Text")
const field = instance.findInstance("Textarea")
const helpLayer = instance.findText("Help Text")
const errorLayer = instance.findText("Error Text")

const label = labelLayer.type === "INSTANCE" ? labelLayer.getString("Label Text") : ""
const filled = field.type === "INSTANCE" && field.getEnum("State", { default: false, filled: true, focus: false, error: true })
const disabled = field.type === "INSTANCE" && field.getEnum("Disabled", { false: false, true: true })
const text = field.type === "INSTANCE" ? field.getString("Input Text") : ""
const attribute = filled ? "defaultValue" : "placeholder"
const help = withHelp && helpLayer.type === "TEXT" ? ` helpText="${helpLayer.textContent}"` : ""
const error = withError && errorLayer.type === "TEXT" ? ` errorMessage="${errorLayer.textContent}"` : ""

export default {
  id: "textarea-group",
  imports: ['import { Textarea } from "lyra-kit"'],
  example: figma.code`<Textarea label="${label}" ${attribute}="${text}"${help}${error}${disabled ? " disabled" : ""} />`,
  metadata: { nestable: true },
}

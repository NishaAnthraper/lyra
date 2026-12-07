// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2630-218
// source=src/components/textarea.tsx
// component=Textarea
import figma from "figma"

const instance = figma.selectedInstance
const disabled = instance.getEnum("Disabled", { false: false, true: true })
const filled = instance.getEnum("State", { default: false, filled: true })
const text = instance.getString("Input Text")
const attribute = filled ? "defaultValue" : "placeholder"

export default {
  id: "textarea",
  imports: ['import { Textarea } from "lyra"'],
  example: figma.code`<Textarea aria-label="Describe the field" ${attribute}="${text}"${disabled ? " disabled" : ""} />`,
  metadata: { nestable: true },
}

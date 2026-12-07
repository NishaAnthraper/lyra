// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2630-194
// source=src/components/input.tsx
// component=Input
import figma from "figma"

const instance = figma.selectedInstance
const disabled = instance.getEnum("Disabled", { false: false, true: true })
const filled = instance.getEnum("State", { default: false, filled: true, focus: false, error: true })
const invalid = instance.getEnum("State", { default: false, filled: false, focus: false, error: true })
const error = invalid ? ' errorMessage="Describe the problem"' : ""
const text = instance.getString("Input Text")
const attribute = filled ? "defaultValue" : "placeholder"

export default {
  id: "input",
  imports: ['import { Input } from "lyra-kit"'],
  example: figma.code`<Input aria-label="Describe the field" ${attribute}="${text}"${error}${disabled ? " disabled" : ""} />`,
  metadata: { nestable: true },
}

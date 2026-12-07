// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2630-324
// source=src/components/radio.tsx
// component=Radio
import figma from "figma"

const instance = figma.selectedInstance
const disabled = instance.getEnum("Disabled", { false: false, true: true })
const checked = instance.getEnum("Checked", { true: true, false: false })
const label = instance.getString("Label Text")
const invalid = instance.getEnum("State", { default: false, focus: false, error: true })
const error = invalid ? ' errorMessage="Describe the problem"' : ""

export default {
  id: "radio",
  imports: ['import { Radio, RadioGroup } from "lyra-kit"'],
  example: figma.code`<RadioGroup aria-label="Describe the choice"${checked ? ' defaultValue="option"' : ""}${error}>
  <Radio value="option" label="${label}"${disabled ? " disabled" : ""} />
</RadioGroup>`,
  metadata: { nestable: true },
}

// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2657-235
// source=src/components/switch.tsx
// component=Switch
import figma from "figma"

const instance = figma.selectedInstance
const checked = instance.getEnum("Checked", { on: true, off: false })
const disabled = instance.getEnum("Disabled", { false: false, true: true })

export default {
  id: "switch",
  imports: ['import { Switch } from "lyra-kit"'],
  example: figma.code`<Switch aria-label="Describe the setting"${checked ? " defaultChecked" : ""}${disabled ? " disabled" : ""} />`,
  metadata: { nestable: true },
}

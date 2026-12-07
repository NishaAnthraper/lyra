// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2823-2108
// source=src/components/input-otp.tsx
// component=InputOTP
import figma from "figma"

const instance = figma.selectedInstance
const withHelp = instance.getEnum("Variant", { Default: false, "With Help Text": true })
const labelLayer = instance.findInstance("Label Text")
const helpLayer = instance.findText("Help Text")
const label = labelLayer.type === "INSTANCE" ? labelLayer.getString("Label Text") : ""
const help = withHelp && helpLayer.type === "TEXT" ? ` helpText="${helpLayer.textContent}"` : ""

export default {
  id: "input-otp-group",
  imports: ['import { InputOTP } from "lyra-kit"'],
  example: figma.code`<InputOTP label="${label}"${help} />`,
  metadata: { nestable: true },
}

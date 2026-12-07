// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2823-2069
// source=src/components/input-otp.tsx
// component=InputOTP
import figma from "figma"

const instance = figma.selectedInstance
const groups = instance.getEnum("Variant", { Default: "", "No Dots": " groups={[6]}", "Two Dots": " groups={[2, 2, 2]}" })

export default {
  id: "input-otp-container",
  imports: ['import { InputOTP } from "lyra-kit"'],
  example: figma.code`<InputOTP aria-label="Verification code"${groups} />`,
  metadata: { nestable: true },
}

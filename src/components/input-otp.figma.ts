// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2823-2034
// source=src/components/input-otp.tsx
// component=InputOTP
import figma from "figma"

const instance = figma.selectedInstance


export default {
  id: "input-otp",
  imports: ['import { InputOTP } from "lyra-kit"'],
  example: figma.code`<InputOTP aria-label="Verification code" />`,
  metadata: { nestable: true },
}

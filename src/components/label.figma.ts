// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2604-4202
// source=src/components/label.tsx
// component=Label
import figma from "figma"

const instance = figma.selectedInstance
const disabled = instance.getEnum("Disabled", { false: false, true: true })
const text = instance.getString("Label Text")

export default {
  id: "label",
  imports: ['import { Label } from "lyra-kit"'],
  example: figma.code`<Label${disabled ? " disabled" : ""}>${text}</Label>`,
  metadata: { nestable: true },
}

// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2776-902
// source=src/components/toggle.tsx
// component=Toggle
import figma from "figma"

const instance = figma.selectedInstance
const variant = instance.getEnum("Variant", { Default: "", Outline: ' variant="outline"' })
const size = instance.getEnum("Size", { default: "", lg: ' size="lg"', sm: ' size="sm"' })
const pressed = instance.getEnum("Toggled", { off: "", on: " defaultPressed" })
const disabled = instance.getEnum("Disabled", { off: "", on: " disabled" })
const showText = instance.getBoolean("Show Text")

export default {
  id: "toggle",
  imports: ['import { Toggle } from "lyra-kit"'],
  example: figma.code`<Toggle${variant}${size}${pressed}${disabled}${showText ? "" : ' aria-label="Name this toggle"'}>${showText ? "Label" : ""}</Toggle>`,
  metadata: { nestable: true },
}

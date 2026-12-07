// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=620-965
// source=src/components/badge.tsx
// component=Badge
import figma from "figma"

const instance = figma.selectedInstance
const variant = instance.getEnum("Variant", {
  default: "default",
  secondary: "secondary",
  destructive: "destructive",
  outline: "outline",
})
const text = instance.getString("Badge Text")

export default {
  id: "badge",
  imports: ['import { Badge } from "lyra-kit"'],
  example: figma.code`<Badge${variant === "default" ? "" : ` variant="${variant}"`}>${text}</Badge>`,
  metadata: { nestable: true },
}

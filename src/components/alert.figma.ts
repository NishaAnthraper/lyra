// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=628-2411
// source=src/components/alert.tsx
// component=Alert
import figma from "figma"

const instance = figma.selectedInstance
const variant = instance.getEnum("Variant", { default: "default", destructive: "destructive" })
const title = instance.getString("Title")
const description = instance.getString("Description")

export default {
  id: "alert",
  imports: ['import { Alert } from "lyra-kit"'],
  example: figma.code`<Alert${variant === "default" ? "" : ` variant="${variant}"`} title="${title}">\n  ${description}\n</Alert>`,
  metadata: { nestable: true },
}

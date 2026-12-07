// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2807-892
// source=src/components/toaster.tsx
// component=Toaster
import figma from "figma"

const instance = figma.selectedInstance
const method = instance.getEnum("Type", {
  Default: "toast",
  "With Description": "toast",
  Info: "toast.info",
  Warning: "toast.warning",
  Error: "toast.error",
  Success: "toast.success",
})
const described = instance.getEnum("Type", {
  Default: false,
  "With Description": true,
  Info: false,
  Warning: false,
  Error: false,
  Success: false,
})
const rich = instance.getEnum("Rich Colors", { on: " richColors", off: "" })
const title = instance.getString("Toast Title")
const options = [
  described ? `description: "${instance.getString("Toast Description")}"` : "",
  instance.getBoolean("Show Action") ? 'action: { label: "Undo", onAction: undo }' : "",
].filter(Boolean)

export default {
  id: "toaster",
  imports: ['import { toast, Toaster } from "lyra-kit"'],
  example: figma.code`// Once, near the top of your app\n<Toaster aria-label="Notifications"${rich} />\n\n${method}("${title}"${options.length ? `, { ${options.join(", ")} }` : ""})`,
  metadata: { nestable: true },
}

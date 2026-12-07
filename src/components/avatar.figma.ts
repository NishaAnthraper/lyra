// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=625-2343
// source=src/components/avatar.tsx
// component=Avatar
import figma from "figma"

const instance = figma.selectedInstance
const image = instance.getEnum("Type", { text: false, image: true })
const initials = instance.getString("Avatar Text")

export default {
  id: "avatar",
  imports: ['import { Avatar } from "lyra-kit"'],
  example: figma.code`<Avatar name="Person's name" initials="${initials}"${image ? ' src="photo.jpg"' : ""} />`,
  metadata: { nestable: true },
}

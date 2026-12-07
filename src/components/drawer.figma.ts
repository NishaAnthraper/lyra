// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2786-1030
// source=src/components/drawer.tsx
// component=Drawer
import figma from "figma"

const instance = figma.selectedInstance
function text(layer: string) {
  const found = instance.findText(layer)
  return found.type === "TEXT" ? found.textContent : ""
}

export default {
  id: "drawer",
  imports: ['import { Button, Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "lyra-kit"'],
  example: figma.code`<Drawer>\n  <DrawerTrigger render={<Button />}>Open</DrawerTrigger>\n  <DrawerContent>\n    <DrawerHeader>\n      <DrawerTitle>${text("Title")}</DrawerTitle>\n      <DrawerDescription>${text("description")}</DrawerDescription>\n    </DrawerHeader>\n    <DrawerFooter>\n      <DrawerClose render={<Button />}>Action</DrawerClose>\n      <DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose>\n    </DrawerFooter>\n  </DrawerContent>\n</Drawer>`,
  metadata: { nestable: true },
}

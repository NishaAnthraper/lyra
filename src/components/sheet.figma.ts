// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2774-777
// source=src/components/sheet.tsx
// component=Sheet
import figma from "figma"

const instance = figma.selectedInstance
function text(layer: string) {
  const found = instance.findText(layer)
  return found.type === "TEXT" ? found.textContent : ""
}

export default {
  id: "sheet",
  imports: ['import { Button, Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "lyra-kit"'],
  example: figma.code`<Sheet>\n  <SheetTrigger render={<Button />}>Open</SheetTrigger>\n  <SheetContent closeLabel="Close">\n    <SheetHeader>\n      <SheetTitle>${text("Sheet Title")}</SheetTitle>\n      <SheetDescription>${text("Sheet Description")}</SheetDescription>\n    </SheetHeader>\n    <SheetFooter>\n      <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>\n      <SheetClose render={<Button />}>Continue</SheetClose>\n    </SheetFooter>\n  </SheetContent>\n</Sheet>`,
  metadata: { nestable: true },
}

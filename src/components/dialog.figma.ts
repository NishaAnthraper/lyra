// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2733-1762
// source=src/components/dialog.tsx
// component=Dialog
import figma from "figma"

const instance = figma.selectedInstance
function text(layer: string) {
  const found = instance.findText(layer)
  return found.type === "TEXT" ? found.textContent : ""
}

export default {
  id: "dialog",
  imports: ['import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "lyra-kit"'],
  example: figma.code`<Dialog>\n  <DialogTrigger render={<Button />}>Open</DialogTrigger>\n  <DialogContent closeLabel="Close">\n    <DialogHeader>\n      <DialogTitle>${text("Dialog Title")}</DialogTitle>\n      <DialogDescription>${text("Dialog Description")}</DialogDescription>\n    </DialogHeader>\n    <DialogFooter>\n      <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>\n      <DialogClose render={<Button />}>Continue</DialogClose>\n    </DialogFooter>\n  </DialogContent>\n</Dialog>`,
  metadata: { nestable: true },
}

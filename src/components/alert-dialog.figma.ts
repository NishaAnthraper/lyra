// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2672-1526
// source=src/components/alert-dialog.tsx
// component=AlertDialog
import figma from "figma"

const instance = figma.selectedInstance
function text(layer: string) {
  const found = instance.findText(layer)
  return found.type === "TEXT" ? found.textContent : ""
}

export default {
  id: "alert-dialog",
  imports: ['import { Button, AlertDialog, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "lyra-kit"'],
  example: figma.code`<AlertDialog>\n  <AlertDialogTrigger render={<Button />}>Open</AlertDialogTrigger>\n  <AlertDialogContent>\n    <AlertDialogHeader>\n      <AlertDialogTitle>${text("Add a title here")}</AlertDialogTitle>\n      <AlertDialogDescription>${text("And add a detailed description here.")}</AlertDialogDescription>\n    </AlertDialogHeader>\n    <AlertDialogFooter>\n      <AlertDialogClose render={<Button variant="outline" />}>Cancel</AlertDialogClose>\n      <AlertDialogClose render={<Button />}>Continue</AlertDialogClose>\n    </AlertDialogFooter>\n  </AlertDialogContent>\n</AlertDialog>`,
  metadata: { nestable: true },
}

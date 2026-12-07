// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2782-1741
// source=src/components/popover.tsx
// component=Popover
import figma from "figma"

const instance = figma.selectedInstance
function text(layer: string) {
  const found = instance.findText(layer)
  return found.type === "TEXT" ? found.textContent : ""
}

export default {
  id: "popover",
  imports: ['import { Button, Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "lyra-kit"'],
  example: figma.code`<Popover>\n  <PopoverTrigger render={<Button />}>Open</PopoverTrigger>\n  <PopoverContent>\n    <PopoverHeader>\n      <PopoverTitle>${text("Popover Title")}</PopoverTitle>\n      <PopoverDescription>${text("Popover Description")}</PopoverDescription>\n    </PopoverHeader>\n  </PopoverContent>\n</Popover>`,
  metadata: { nestable: true },
}

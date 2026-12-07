// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2763-2965
// source=src/components/command.tsx
// component=Command
import figma from "figma"

const instance = figma.selectedInstance


export default {
  id: "command",
  imports: ['import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "lyra-kit"'],
  example: figma.code`<Command>\n  <CommandInput aria-label="Search commands" />\n  <CommandEmpty>Nothing found.</CommandEmpty>\n  <CommandList>\n    <CommandItem value="one">Command</CommandItem>\n  </CommandList>\n</Command>`,
  metadata: { nestable: true },
}

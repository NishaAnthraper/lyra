// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2688-451
// source=src/components/tooltip.tsx
// component=Tooltip
import figma from "figma"

const instance = figma.selectedInstance
const label = instance.getString("Text")

export default {
  id: "tooltip",
  imports: ['import { Button, Tooltip, TooltipContent, TooltipTrigger } from "lyra-kit"'],
  example: figma.code`<Tooltip>\n  <TooltipTrigger render={<Button />}>Trigger</TooltipTrigger>\n  <TooltipContent>${label}</TooltipContent>\n</Tooltip>`,
  metadata: { nestable: true },
}

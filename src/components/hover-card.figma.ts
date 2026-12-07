// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2785-828
// source=src/components/hover-card.tsx
// component=HoverCard
import figma from "figma"

const instance = figma.selectedInstance
function text(layer: string) {
  const found = instance.findText(layer)
  return found.type === "TEXT" ? found.textContent : ""
}

export default {
  id: "hover-card",
  imports: ['import { HoverCard, HoverCardContent, HoverCardDescription, HoverCardHeader, HoverCardTitle, HoverCardTrigger } from "lyra-kit"'],
  example: figma.code`<HoverCard>\n  <HoverCardTrigger href="/page">Link</HoverCardTrigger>\n  <HoverCardContent>\n    <HoverCardHeader>\n      <HoverCardTitle>${text("Hover Card Title")}</HoverCardTitle>\n      <HoverCardDescription>${text("Hover Card Description")}</HoverCardDescription>\n    </HoverCardHeader>\n  </HoverCardContent>\n</HoverCard>`,
  metadata: { nestable: true },
}

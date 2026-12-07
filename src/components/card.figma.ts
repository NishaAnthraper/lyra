// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2779-1515
// source=src/components/card.tsx
// component=Card
import figma from "figma"

const instance = figma.selectedInstance
function text(layer: string) {
  const found = instance.findText(layer)
  return found.type === "TEXT" ? found.textContent : ""
}

export default {
  id: "card",
  imports: ['import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "lyra-kit"'],
  example: figma.code`<Card>\n  <CardHeader>\n    <CardTitle>${text("Card Title")}</CardTitle>\n    <CardDescription>${text("Card Description")}</CardDescription>\n  </CardHeader>\n  <CardContent>${text("Main Content")}</CardContent>\n  <CardFooter>{/* Buttons */}</CardFooter>\n</Card>`,
  metadata: { nestable: true },
}

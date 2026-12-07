// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2643-1487
// source=src/components/accordion.tsx
// component=Accordion
import figma from "figma"

const instance = figma.selectedInstance
const open = instance.getEnum("State", { open: true, hover: false, closed: false })

export default {
  id: "accordion",
  imports: ['import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "lyra-kit"'],
  example: figma.code`<Accordion${open ? ' defaultValue={["item"]}' : ""}>\n  <AccordionItem value="item">\n    <AccordionTrigger>Question</AccordionTrigger>\n    <AccordionPanel>Answer</AccordionPanel>\n  </AccordionItem>\n</Accordion>`,
  metadata: { nestable: true },
}

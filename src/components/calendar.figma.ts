// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2680-343
// source=src/components/calendar.tsx
// component=Calendar
import figma from "figma"

const instance = figma.selectedInstance


export default {
  id: "calendar",
  imports: ['import { Calendar } from "lyra-kit"'],
  example: figma.code`<Calendar aria-label="Choose a date" />`,
  metadata: { nestable: true },
}

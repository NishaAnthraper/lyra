// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2819-1826
// source=src/components/date-picker.tsx
// component=DatePicker
import figma from "figma"

const instance = figma.selectedInstance


export default {
  id: "date-picker",
  imports: ['import { DatePicker } from "lyra-kit"'],
  example: figma.code`<DatePicker label="Date" placeholder="Pick a date" />`,
  metadata: { nestable: true },
}

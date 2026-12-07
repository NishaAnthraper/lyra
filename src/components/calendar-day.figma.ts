// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2681-469
// source=src/components/calendar.tsx
// component=Calendar
import figma from "figma"

const instance = figma.selectedInstance
const state = instance.getEnum("State", {
  default: "",
  hover: "",
  disabled: " disabled",
  current: ' defaultValue="2026-03-13"',
  selected: ' mode="range" defaultValue={["2026-03-13", "2026-03-19"]}',
  week: "",
})

export default {
  id: "calendar-day",
  imports: ['import { Calendar } from "lyra-kit"'],
  example: figma.code`<Calendar aria-label="Choose a date"${state} />`,
  metadata: { nestable: true },
}

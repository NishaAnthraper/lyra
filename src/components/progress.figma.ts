// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2641-182
// source=src/components/progress.tsx
// component=Progress
import figma from "figma"

const instance = figma.selectedInstance
const value = instance.getEnum("Progress", { none: 0, some: 27, full: 100 })

export default {
  id: "progress",
  imports: ['import { Progress } from "lyra-kit"'],
  example: figma.code`<Progress aria-label="Describe the task" value={${value}} />`,
  metadata: { nestable: true },
}

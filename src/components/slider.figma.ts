// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2666-1561
// source=src/components/slider.tsx
// component=Slider
import figma from "figma"

const instance = figma.selectedInstance
const value = instance.getEnum("Position", { default: 50, low: 0, high: 100 })

export default {
  id: "slider",
  imports: ['import { Slider } from "lyra-kit"'],
  example: figma.code`<Slider thumbLabels={["Name this value"]} defaultValue={${value}} />`,
  metadata: { nestable: true },
}

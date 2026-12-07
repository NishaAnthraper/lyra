// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2814-1275
// source=src/components/table.tsx
// component=TableCell
import figma from "figma"

const instance = figma.selectedInstance
const part = instance.getEnum("View", {
  "Table Cell": "TableCell",
  "Header Cell": "TableHead",
  "Footer Cell": "TableCell",
  "Table Cell - Last": "TableCell",
  "Table Footer": "TableCell",
})
const label = instance.getString("Label")

export default {
  id: "table",
  imports: ['import { TableCell, TableHead } from "lyra-kit"'],
  example: figma.code`<${part}>${label}</${part}>`,
  metadata: { nestable: true },
}

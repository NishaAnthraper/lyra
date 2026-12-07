// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2648-238
// source=src/components/pagination.tsx
// component=Pagination
import figma from "figma"

const instance = figma.selectedInstance


export default {
  id: "pagination-item",
  imports: ['import { Pagination } from "lyra-kit"'],
  example: figma.code`<Pagination aria-label="Pagination" previousLabel="Previous" nextLabel="Next" pageCount={10} />`,
  metadata: { nestable: true },
}

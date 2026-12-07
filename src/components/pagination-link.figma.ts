// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2648-223
// source=src/components/pagination.tsx
// component=Pagination
import figma from "figma"

const instance = figma.selectedInstance


export default {
  id: "pagination-link",
  imports: ['import { Pagination } from "lyra-kit"'],
  example: figma.code`<Pagination aria-label="Pagination" previousLabel="Previous" nextLabel="Next" pageCount={10} />`,
  metadata: { nestable: true },
}

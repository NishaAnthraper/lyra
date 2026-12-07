// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2674-2237
// source=src/components/breadcrumb.tsx
// component=BreadcrumbItem
import figma from "figma"

const instance = figma.selectedInstance
const code = instance.getEnum("State", {
  default: '<BreadcrumbItem>\n  <BreadcrumbLink href="/page">Label</BreadcrumbLink>\n</BreadcrumbItem>',
  page: "<BreadcrumbItem>\n  <BreadcrumbPage>Label</BreadcrumbPage>\n</BreadcrumbItem>",
  ellipsis: "<BreadcrumbItem>\n  <BreadcrumbEllipsis />\n</BreadcrumbItem>",
  separator: "<BreadcrumbSeparator />",
})

export default {
  id: "breadcrumb-item",
  imports: ['import { BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from "lyra-kit"'],
  example: figma.code`${code}`,
  metadata: { nestable: true },
}

// Contract: spec/components/pagination.md
import {
  Pagination as BasePagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from "@ui-sdk/react/pagination"
import type { ComponentProps, JSXElementConstructor } from "react"
import { chevronEnd, chevronStart, dots } from "./icons"
import { join } from "./overlay"

// Lyra takes a plain class name; everything else is passed through.
type Styled<T extends JSXElementConstructor<any>> = Omit<ComponentProps<T>, "className"> & { className?: string }

const control =
  "m-0 box-border inline-flex h-10 cursor-pointer items-center justify-center gap-1 rounded-md border border-solid " +
  "border-transparent bg-transparent font-sans text-sm font-medium text-foreground no-underline " +
  "not-data-disabled:hover:bg-muted data-disabled:cursor-default data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

const page = join(control, "w-10 p-0 data-current:border-border data-current:bg-background data-current:hover:bg-muted")

export type PaginationProps = Omit<Styled<typeof BasePagination>, "children"> & {
  "aria-label": string
  previousLabel: string
  nextLabel: string
}

export function Pagination({ previousLabel, nextLabel, ...props }: PaginationProps) {
  return (
    <BasePagination {...props}>
      <PaginationList className="m-0 flex list-none flex-wrap items-center gap-1 p-0">
        {({ items }) => (
          <>
            <PaginationItem>
              <PaginationPrevious className={join(control, "ps-2.5 pe-4")}>
                {chevronStart}
                {previousLabel}
              </PaginationPrevious>
            </PaginationItem>
            {items.map((item) => (
              <PaginationItem key={item}>
                {typeof item === "number" ? (
                  <PaginationLink page={item} className={page} />
                ) : (
                  <PaginationEllipsis className="inline-flex size-9 items-center justify-center text-foreground">
                    {dots}
                  </PaginationEllipsis>
                )}
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext className={join(control, "ps-4 pe-2.5")}>
                {nextLabel}
                {chevronEnd}
              </PaginationNext>
            </PaginationItem>
          </>
        )}
      </PaginationList>
    </BasePagination>
  )
}

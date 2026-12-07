// Contract: spec/components/breadcrumb.md
import type { ComponentProps } from "react"
import { chevronEnd, dots } from "./icons"
import { join } from "./overlay"

export function Breadcrumb(props: ComponentProps<"nav"> & { "aria-label": string }) {
  return <nav {...props} />
}

export function BreadcrumbList({ className, ...props }: ComponentProps<"ol">) {
  const look = "m-0 flex list-none flex-wrap items-center gap-2 p-0 font-sans text-sm text-muted-foreground"
  return <ol {...props} className={join(look, className)} />
}

export function BreadcrumbItem({ className, ...props }: ComponentProps<"li">) {
  return <li {...props} className={join("inline-flex items-center", className)} />
}

export function BreadcrumbLink({ className, ...props }: ComponentProps<"a"> & { href: string }) {
  return <a {...props} className={join("rounded-sm py-0.5 text-muted-foreground no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", className)} />
}

export function BreadcrumbPage({ className, ...props }: ComponentProps<"span">) {
  return <span aria-current="page" {...props} className={join("text-foreground", className)} />
}

export function BreadcrumbSeparator({ className, ...props }: ComponentProps<"li">) {
  return (
    <li aria-hidden="true" {...props} className={join("inline-flex size-5 items-center justify-center *:size-3.5", className)}>
      {chevronEnd}
    </li>
  )
}

export function BreadcrumbEllipsis({ className, ...props }: ComponentProps<"span">) {
  return (
    <span aria-hidden="true" {...props} className={join("inline-flex size-5 items-center justify-center", className)}>
      {dots}
    </span>
  )
}

// Contract: spec/components/tabs.md
import { Tabs, TabsList as BaseList, TabsPanel as BasePanel, TabsTab as BaseTab } from "@ui-sdk/react/tabs"
import type { ComponentProps, JSXElementConstructor } from "react"
import { join } from "./overlay"

// Lyra takes a plain class name; everything else is passed through.
type Styled<T extends JSXElementConstructor<any>> = Omit<ComponentProps<T>, "className"> & { className?: string }

export { Tabs }

// A tab list has no visible heading, so it has to be given a name.
type ListProps = Styled<typeof BaseList> & ({ "aria-label": string } | { "aria-labelledby": string })

export function TabsList({ className, ...props }: ListProps) {
  return <BaseList {...props} className={join("box-border inline-flex h-10 items-center gap-2 rounded-md bg-muted p-1", className)} />
}

const tab =
  "m-0 box-border inline-flex h-8 cursor-pointer items-center gap-2 rounded-xs border-0 bg-transparent px-3 py-1.5 " +
  "font-sans text-sm font-medium whitespace-nowrap text-muted-foreground " +
  "data-selected:bg-background data-selected:text-foreground data-selected:shadow-xs " +
  "data-disabled:cursor-default data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

export function TabsTab({ className, ...props }: Styled<typeof BaseTab>) {
  return <BaseTab {...props} className={join(tab, className)} />
}

export function TabsPanel({ className, ...props }: Styled<typeof BasePanel>) {
  return <BasePanel {...props} className={join("rounded-sm pt-2 font-sans text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", className)} />
}

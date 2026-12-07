// Contract: spec/components/scroll-area.md
import { ScrollArea as BaseArea, ScrollAreaContent, ScrollAreaScrollbar, ScrollAreaThumb, ScrollAreaViewport } from "@ui-sdk/react/scroll-area"
import type { ReactNode } from "react"
import { join } from "./overlay"

export type ScrollAreaProps = {
  "aria-label": string
  orientation?: "vertical" | "horizontal"
  // Give it a height or width here, or there is nothing to scroll.
  className?: string
  children: ReactNode
}

export function ScrollArea({ orientation = "vertical", className, children, ...props }: ScrollAreaProps) {
  const bar = orientation === "vertical" ? "inset-y-0 end-0 w-2.5" : "inset-x-0 bottom-0 h-2.5"
  return (
    <BaseArea className={join("relative flex flex-col overflow-hidden font-sans text-sm text-foreground", className)}>
      <ScrollAreaViewport role="region" {...props} className="min-h-0 w-full flex-1 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-ring">
        <ScrollAreaContent className={orientation === "horizontal" ? "w-max" : undefined}>{children}</ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar orientation={orientation} className={join("absolute flex touch-none not-data-visible:invisible", bar)}>
        <ScrollAreaThumb className="relative rounded-full bg-border" />
      </ScrollAreaScrollbar>
    </BaseArea>
  )
}

// Contract: spec/components/tooltip.md
import {
  Tooltip, TooltipContent as BaseContent, TooltipTrigger,
} from "@ui-sdk/react/tooltip"
import type { ComponentProps, JSXElementConstructor } from "react"
import { floating, join } from "./overlay"

// Lyra takes a plain class name; everything else is passed through.
type Styled<T extends JSXElementConstructor<any>> = Omit<ComponentProps<T>, "className"> & { className?: string }

export { Tooltip, TooltipTrigger }

export function TooltipContent({ className, ...props }: Styled<typeof BaseContent>) {
  const look = "overflow-visible px-3 py-1.5 text-sm font-medium data-instant:transition-none"
  return <BaseContent sideOffset={4} {...props} className={join(floating, look, className)} />
}

// Contract: spec/components/hover-card.md
import {
  HoverCard, HoverCardContent as BaseContent, HoverCardTrigger as BaseTrigger,
} from "@ui-sdk/react/hover-card"
import type { ComponentProps, JSXElementConstructor } from "react"
import { description, floating, join, smallTitle } from "./overlay"

// Lyra takes a plain class name; everything else is passed through.
type Styled<T extends JSXElementConstructor<any>> = Omit<ComponentProps<T>, "className"> & { className?: string }

export { HoverCard }

export function HoverCardTrigger({ className, ...props }: Styled<typeof BaseTrigger>) {
  const look = "rounded-sm text-primary underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
  return <BaseTrigger {...props} className={join(look, className)} />
}

export function HoverCardContent({ className, ...props }: Styled<typeof BaseContent>) {
  return <BaseContent sideOffset={4} {...props} className={join(floating, "w-64 flex-col gap-4 p-4 data-open:flex", className)} />
}

export function HoverCardHeader({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={join("flex flex-col gap-1", className)} />
}

export function HoverCardTitle({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={join(smallTitle, className)} />
}

export function HoverCardDescription({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={join(description, className)} />
}

// Contract: spec/components/popover.md
import {
  Popover, PopoverClose, PopoverContent as BaseContent, PopoverDescription as BaseDescription,
  PopoverTitle as BaseTitle, PopoverTrigger,
} from "@ui-sdk/react/popover"
import type { ComponentProps, JSXElementConstructor } from "react"
import { description, floating, join, smallTitle } from "./overlay"

// Lyra takes a plain class name; everything else is passed through.
type Styled<T extends JSXElementConstructor<any>> = Omit<ComponentProps<T>, "className"> & { className?: string }

export { Popover, PopoverClose, PopoverTrigger }

export function PopoverContent({ className, ...props }: Styled<typeof BaseContent>) {
  return <BaseContent sideOffset={4} {...props} className={join(floating, "w-72 flex-col gap-4 p-4 data-open:flex", className)} />
}

export function PopoverHeader({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={join("flex flex-col gap-1", className)} />
}

export function PopoverTitle({ className, ...props }: Styled<typeof BaseTitle>) {
  return <BaseTitle {...props} className={join(smallTitle, className)} />
}

export function PopoverDescription({ className, ...props }: Styled<typeof BaseDescription>) {
  return <BaseDescription {...props} className={join(description, className)} />
}

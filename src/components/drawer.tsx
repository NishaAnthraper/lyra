// Contract: spec/components/drawer.md
import {
  Drawer as BaseDrawer, DrawerBackdrop, DrawerClose as BaseClose, DrawerContent as BaseContent,
  DrawerDescription as BaseDescription, DrawerTitle as BaseTitle, DrawerTrigger as BaseTrigger,
} from "@ui-sdk/react/drawer"
import type { ComponentProps, JSXElementConstructor, ReactNode } from "react"
import { backdrop, description, join, title } from "./overlay"

// Lyra takes a plain class name; everything else is passed through.
type Styled<T extends JSXElementConstructor<any>> = Omit<ComponentProps<T>, "className"> & { className?: string }

export { BaseClose as DrawerClose, BaseTrigger as DrawerTrigger }

export function Drawer(props: Omit<ComponentProps<typeof BaseDrawer>, "side">) {
  return <BaseDrawer {...props} side="bottom" />
}

const drawer =
  "relative box-border flex max-h-[85dvh] w-full flex-col items-center overflow-y-auto rounded-t-lg bg-background " +
  "px-4 py-4 font-sans text-foreground"

export function DrawerContent({ className, children, ...props }: Omit<Styled<typeof BaseContent>, "children"> & { children?: ReactNode }) {
  return (
    <>
      <DrawerBackdrop className={backdrop} />
      <BaseContent {...props} className={join(drawer, className)}>
        <div aria-hidden="true" className="h-2 w-25 shrink-0 rounded-full bg-muted" />
        <div className="flex w-80 max-w-full flex-col gap-4 pt-2">{children}</div>
      </BaseContent>
    </>
  )
}

export function DrawerHeader({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={join("flex flex-col gap-1 text-center", className)} />
}

export function DrawerTitle({ className, ...props }: Styled<typeof BaseTitle>) {
  return <BaseTitle {...props} className={join(title, className)} />
}

export function DrawerDescription({ className, ...props }: Styled<typeof BaseDescription>) {
  return <BaseDescription {...props} className={join(description, className)} />
}

export function DrawerFooter({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={join("flex flex-col gap-2 *:w-full", className)} />
}

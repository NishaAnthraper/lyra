// Contract: spec/components/sheet.md
import {
  Drawer as BaseDrawer, DrawerBackdrop, DrawerClose as BaseClose, DrawerContent as BaseContent,
  DrawerDescription as BaseDescription, DrawerTitle as BaseTitle, DrawerTrigger as BaseTrigger,
} from "@ui-sdk/react/drawer"
import type { ComponentProps, JSXElementConstructor, ReactNode } from "react"
import { backdrop, closeX, description, footer, header, join, title, xIcon } from "./overlay"

// Lyra takes a plain class name; everything else is passed through.
type Styled<T extends JSXElementConstructor<any>> = Omit<ComponentProps<T>, "className"> & { className?: string }

export { BaseClose as SheetClose, BaseTrigger as SheetTrigger }

export function Sheet({ side = "end", ...props }: ComponentProps<typeof BaseDrawer>) {
  return <BaseDrawer side={side} {...props} />
}

const sheet =
  "relative box-border flex flex-col gap-4 overflow-y-auto bg-background p-6 font-sans text-foreground shadow-lg " +
  "data-[side=left]:h-full data-[side=left]:w-112 data-[side=left]:max-w-[85vw] " +
  "data-[side=right]:h-full data-[side=right]:w-112 data-[side=right]:max-w-[85vw] " +
  "data-[side=top]:max-h-[85dvh] data-[side=top]:w-full data-[side=bottom]:max-h-[85dvh] data-[side=bottom]:w-full"

export function SheetContent({ closeLabel, className, children, ...props }: Omit<Styled<typeof BaseContent>, "children"> & { closeLabel: string; children?: ReactNode }) {
  return (
    <>
      <DrawerBackdrop className={backdrop} />
      <BaseContent {...props} className={join(sheet, className)}>
        {children}
        <BaseClose aria-label={closeLabel} className={closeX}>
          {xIcon}
        </BaseClose>
      </BaseContent>
    </>
  )
}

export function SheetHeader({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={join(header, className)} />
}

export function SheetTitle({ className, ...props }: Styled<typeof BaseTitle>) {
  return <BaseTitle {...props} className={join(title, className)} />
}

export function SheetDescription({ className, ...props }: Styled<typeof BaseDescription>) {
  return <BaseDescription {...props} className={join(description, className)} />
}

export function SheetFooter({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={join(footer, className)} />
}

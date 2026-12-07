// Contract: spec/components/dialog.md
import {
  Dialog, DialogBackdrop, DialogClose, DialogContent as BaseContent, DialogDescription as BaseDescription,
  DialogTitle as BaseTitle, DialogTrigger,
} from "@ui-sdk/react/dialog"
import type { ComponentProps, JSXElementConstructor, ReactNode } from "react"
import { backdropFade, closeX, description, footer, header, join, modal, title, xIcon } from "./overlay"

// Lyra takes a plain class name; everything else is passed through.
type Styled<T extends JSXElementConstructor<any>> = Omit<ComponentProps<T>, "className"> & { className?: string }

export { Dialog, DialogClose, DialogTrigger }

export function DialogContent({ closeLabel, className, children, ...props }: Omit<Styled<typeof BaseContent>, "children"> & { closeLabel: string; children?: ReactNode }) {
  return (
    <>
      <DialogBackdrop className={backdropFade} />
      <BaseContent {...props} className={join(modal, "shadow-lg", className)}>
        {children}
        {/* Last in the page order, so focus starts on the content, not on the X. */}
        <DialogClose aria-label={closeLabel} className={closeX}>
          {xIcon}
        </DialogClose>
      </BaseContent>
    </>
  )
}

export function DialogHeader({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={join(header, className)} />
}

export function DialogTitle({ className, ...props }: Styled<typeof BaseTitle>) {
  return <BaseTitle {...props} className={join(title, className)} />
}

export function DialogDescription({ className, ...props }: Styled<typeof BaseDescription>) {
  return <BaseDescription {...props} className={join(description, className)} />
}

export function DialogFooter({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={join(footer, className)} />
}

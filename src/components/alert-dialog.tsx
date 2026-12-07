// Contract: spec/components/alert-dialog.md
import {
  AlertDialog, AlertDialogBackdrop, AlertDialogClose, AlertDialogContent as BaseContent,
  AlertDialogDescription as BaseDescription, AlertDialogTitle as BaseTitle, AlertDialogTrigger,
} from "@ui-sdk/react/alert-dialog"
import type { ComponentProps, JSXElementConstructor } from "react"
import { backdropFade, description, footer, join, modal, title } from "./overlay"

// Lyra takes a plain class name; everything else is passed through.
type Styled<T extends JSXElementConstructor<any>> = Omit<ComponentProps<T>, "className"> & { className?: string }

export { AlertDialog, AlertDialogClose, AlertDialogTrigger }

export function AlertDialogContent({ className, ...props }: Styled<typeof BaseContent>) {
  return (
    <>
      <AlertDialogBackdrop className={backdropFade} />
      <BaseContent {...props} className={join(modal, className)} />
    </>
  )
}

export function AlertDialogHeader({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={join("flex flex-col gap-2", className)} />
}

export function AlertDialogTitle({ className, ...props }: Styled<typeof BaseTitle>) {
  return <BaseTitle {...props} className={join(title, className)} />
}

export function AlertDialogDescription({ className, ...props }: Styled<typeof BaseDescription>) {
  return <BaseDescription {...props} className={join(description, className)} />
}

export function AlertDialogFooter({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={join(footer, className)} />
}

// Contract: spec/components/toaster.md
import { ToastAction, ToastDescription, ToastRegion, ToastTitle, Toast, toast } from "@ui-sdk/react/toast"
import { join } from "./overlay"

export { toast }

const icons = {
  success: "M8 12.5l2.5 2.5L16 9.5",
  info: "M12 11v5M12 8h.01",
  warning: "M12 10v4M12 17h.01",
  error: "M12 8v5M12 16h.01",
}

const rich = {
  success: "border-toast-success-border bg-toast-success text-toast-success-foreground",
  info: "border-toast-info-border bg-toast-info text-toast-info-foreground",
  warning: "border-toast-warning-border bg-toast-warning text-toast-warning-foreground",
  error: "border-toast-error-border bg-toast-error text-toast-error-foreground",
}

const richAction = {
  success: "bg-toast-success-foreground",
  info: "bg-toast-info-foreground",
  warning: "bg-toast-warning-foreground",
  error: "bg-toast-error-foreground",
}

function Icon({ type }: { type: keyof typeof icons }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {type === "warning" ? <path d="M12 3.5 21.5 20h-19z" /> : <circle cx="12" cy="12" r="9" />}
      <path d={icons[type]} />
    </svg>
  )
}

const box =
  "box-border flex w-96 max-w-[calc(100vw-(--spacing(8)))] items-center gap-2 rounded-lg border border-solid p-4 font-sans shadow-lg " +
  "translate-x-(--toast-swipe-x) translate-y-(--toast-swipe-y) transition-opacity duration-200 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none"

export type ToasterProps = {
  // Names the notification area for screen readers.
  "aria-label": string
  // Figma "Rich Colors".
  richColors?: boolean
}

export function Toaster({ richColors, ...props }: ToasterProps) {
  return (
    <ToastRegion {...props} className={
        "m-0 overflow-visible border-0 bg-transparent p-4 " +
        "[&_[data-slot=toast-list]]:m-0 [&_[data-slot=toast-list]]:flex [&_[data-slot=toast-list]]:list-none " +
        "[&_[data-slot=toast-list]]:flex-col [&_[data-slot=toast-list]]:gap-2 [&_[data-slot=toast-list]]:p-0"
      }>
      {(item) => {
        const type = item.type && item.type in icons ? (item.type as keyof typeof icons) : undefined
        const colored = richColors && type
        return (
          <Toast className={join(box, colored ? rich[type] : "border-border bg-background text-foreground")}>
            {type ? <Icon type={type} /> : null}
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <ToastTitle className="m-0 text-sm font-medium" />
              <ToastDescription className={join("m-0 text-sm", colored ? undefined : "text-muted-foreground")} />
            </div>
            <ToastAction
              className={join(
                "m-0 h-7 shrink-0 cursor-pointer rounded-sm border-0 px-2 font-sans text-sm font-medium text-primary-foreground " +
                  "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring",
                colored ? richAction[type] : "bg-primary hover:bg-primary-hover",
              )}
            />
          </Toast>
        )
      }}
    </ToastRegion>
  )
}

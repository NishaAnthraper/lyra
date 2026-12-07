// Contract: spec/components/alert.md
import type { ComponentProps, ReactNode } from "react"

const base = "box-border flex gap-3 rounded-lg border border-solid bg-background p-4 font-sans"

const variants = {
  default: "border-border text-foreground",
  destructive: "border-destructive text-destructive",
}

const infoCircle = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" />
  </svg>
)

export type AlertProps = Omit<ComponentProps<"div">, "title"> & {
  variant?: keyof typeof variants
  title: ReactNode
  icon?: ReactNode
  // Reads the alert out as soon as it appears.
  announce?: boolean
}

export function Alert({ variant = "default", title, icon = infoCircle, announce, className, children, ...props }: AlertProps) {
  return (
    <div
      role={announce ? "alert" : undefined}
      {...props}
      className={[base, variants[variant], className].filter(Boolean).join(" ")}
    >
      {icon ? (
        <span aria-hidden="true" className="flex shrink-0 py-0.5">
          <span className="inline-flex size-5 *:size-full">{icon}</span>
        </span>
      ) : null}
      <div className="flex flex-col gap-1">
        <div className="text-base font-medium">{title}</div>
        {children ? <div className="text-sm">{children}</div> : null}
      </div>
    </div>
  )
}

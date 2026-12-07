// Contract: spec/components/badge.md
import type { ComponentProps } from "react"

const base =
  "box-border inline-flex w-fit shrink-0 items-center gap-2 rounded-lg border border-solid px-2 py-0.5 " +
  "font-sans text-xs font-semibold whitespace-nowrap"

const variants = {
  default: "border-primary bg-primary text-primary-foreground",
  secondary: "border-secondary bg-secondary text-secondary-foreground",
  destructive: "border-destructive bg-destructive text-destructive-foreground",
  outline: "border-border bg-transparent text-foreground",
}

export type BadgeProps = ComponentProps<"span"> & { variant?: keyof typeof variants }

export function Badge({ variant = "default", className, ...props }: BadgeProps) {
  return <span {...props} className={[base, variants[variant], className].filter(Boolean).join(" ")} />
}

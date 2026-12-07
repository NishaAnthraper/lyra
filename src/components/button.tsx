// Contract: spec/components/button.md
import { Button as ButtonBehavior } from "@ui-sdk/react/button"
import type { ComponentProps, ReactNode } from "react"

const base =
  "box-border m-0 inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg " +
  "font-sans text-sm font-medium " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring " +
  "data-disabled:cursor-default data-disabled:opacity-50 data-pending:cursor-wait"

const variants = {
  default: "border-0 bg-primary text-primary-foreground not-data-disabled:hover:bg-primary-hover",
  secondary: "border-0 bg-secondary text-secondary-foreground not-data-disabled:hover:opacity-80",
  destructive: "border-0 bg-destructive text-destructive-foreground not-data-disabled:hover:bg-destructive-hover",
  outline:
    "border border-solid border-input bg-background text-accent-foreground shadow-xs not-data-disabled:hover:bg-accent",
  ghost:
    "border-0 bg-transparent text-foreground not-data-disabled:hover:bg-accent not-data-disabled:hover:text-accent-foreground",
  link: "border-0 bg-transparent text-primary",
}

const sizes = {
  sm: "h-8 px-3 py-0",
  md: "h-9 px-4 py-2",
  lg: "h-10 px-6 py-0",
  icon: "size-10 p-0",
}

type BehaviorProps = ComponentProps<typeof ButtonBehavior>

type SharedProps = Omit<BehaviorProps, "className" | "aria-label" | "aria-labelledby"> & {
  variant?: keyof typeof variants
  className?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}

// An icon-only button has no visible text, so it has to be given a name.
type NameProps =
  | { size?: "sm" | "md" | "lg"; "aria-label"?: string; "aria-labelledby"?: string }
  | { size: "icon"; "aria-label": string; "aria-labelledby"?: string }
  | { size: "icon"; "aria-label"?: string; "aria-labelledby": string }

export type ButtonProps = SharedProps & NameProps

// Icons are decoration: screen readers hear the button's name instead.
function Icon({ children }: { children: ReactNode }) {
  if (!children) return null
  return (
    <span aria-hidden="true" className="inline-flex size-5 shrink-0 *:size-full">
      {children}
    </span>
  )
}

export function Button({ variant = "default", size = "md", className, leftIcon, rightIcon, children, ...props }: ButtonProps) {
  const classes = [base, variants[variant], sizes[size], className].filter(Boolean).join(" ")

  return (
    <ButtonBehavior {...props} className={classes}>
      <Icon>{leftIcon}</Icon>
      {size === "icon" ? <Icon>{children as ReactNode}</Icon> : (children as ReactNode)}
      <Icon>{rightIcon}</Icon>
    </ButtonBehavior>
  )
}

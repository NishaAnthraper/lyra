// Contract: spec/components/toggle.md
import { Toggle as BaseToggle, ToggleGroup as BaseGroup } from "@ui-sdk/react/toggle"
import type { ComponentProps, JSXElementConstructor, ReactNode } from "react"
import { join } from "./overlay"

// Lyra takes a plain class name; everything else is passed through.
type Styled<T extends JSXElementConstructor<any>> = Omit<ComponentProps<T>, "className"> & { className?: string }

const base =
  "m-0 box-border inline-flex cursor-pointer items-center justify-center rounded-md bg-transparent font-sans text-sm " +
  "font-medium text-foreground hover:bg-muted data-pressed:bg-accent data-pressed:text-accent-foreground " +
  "data-disabled:cursor-default data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring"

const variants = { default: "border-0", outline: "border border-solid border-input" }
const sizes = { sm: "h-9 gap-2 px-2.5", md: "h-10 gap-2 px-3", lg: "h-11 gap-2.5 px-5" }

export type ToggleProps = Omit<Styled<typeof BaseToggle>, "children"> & {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  icon?: ReactNode
  children?: ReactNode
}

export function Toggle({ variant = "default", size = "md", icon, className, children, ...props }: ToggleProps) {
  return (
    <BaseToggle {...props} className={join(base, variants[variant], sizes[size], className)}>
      {icon ? (
        <span aria-hidden="true" className="inline-flex size-4 shrink-0 *:size-full">
          {icon}
        </span>
      ) : null}
      {children}
    </BaseToggle>
  )
}

type GroupProps = Styled<typeof BaseGroup> & ({ "aria-label": string } | { "aria-labelledby": string })

export function ToggleGroup({ className, ...props }: GroupProps) {
  return <BaseGroup {...props} className={join("inline-flex gap-1", className)} />
}

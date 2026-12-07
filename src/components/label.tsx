// Contract: spec/components/label.md
import { Label as LabelBehavior } from "@ui-sdk/react/label"
import type { ComponentProps } from "react"
import { labelText } from "./field"

export type LabelProps = Omit<ComponentProps<typeof LabelBehavior>, "className"> & {
  disabled?: boolean
  className?: string
}

export function Label({ disabled, className, ...props }: LabelProps) {
  const classes = [labelText, disabled && "opacity-70", className].filter(Boolean).join(" ")
  return <LabelBehavior {...props} className={classes} />
}

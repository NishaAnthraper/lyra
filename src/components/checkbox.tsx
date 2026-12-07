// Contract: spec/components/checkbox.md
import { Checkbox as CheckboxBehavior, CheckboxIndicator } from "@ui-sdk/react/checkbox"
import type { ComponentProps } from "react"
import { FieldFrame, focusRing, type FieldProps, type Named } from "./field"

// The invisible "after" layer makes the press area bigger than the 16px box.
const box =
  "relative box-border m-0 mt-0.5 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center " +
  "rounded-sm border border-solid border-primary bg-background p-0 text-primary-foreground " +
  "after:absolute after:-inset-1.5 data-checked:bg-primary " +
  "aria-invalid:border-destructive data-disabled:cursor-default data-disabled:opacity-50 " +
  focusRing

type BehaviorProps = ComponentProps<typeof CheckboxBehavior>

export type CheckboxProps = Omit<BehaviorProps, "className" | "children" | "checked" | "defaultChecked" | "onCheckedChange"> &
  FieldProps & {
    checked?: boolean
    defaultChecked?: boolean
    onCheckedChange?: (checked: boolean) => void
    className?: string
  } & Named

export function Checkbox(props: CheckboxProps) {
  const { label, helpText, errorMessage, disabled, className, onCheckedChange, ...rest } = props as CheckboxProps &
    FieldProps
  return (
    <FieldFrame layout="inline" {...{ label, helpText, errorMessage, disabled }}>
      <CheckboxBehavior
        {...rest}
        disabled={disabled}
        onCheckedChange={onCheckedChange && ((checked) => onCheckedChange(checked === true))}
        className={[box, className].filter(Boolean).join(" ")}
      >
        <CheckboxIndicator className="inline-flex size-3">
          <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 6.5 5 8.5 9 3.5" />
          </svg>
        </CheckboxIndicator>
      </CheckboxBehavior>
    </FieldFrame>
  )
}

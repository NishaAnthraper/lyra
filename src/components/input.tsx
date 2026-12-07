// Contract: spec/components/input.md
import { Input as InputBehavior } from "@ui-sdk/react/input"
import type { ComponentProps } from "react"
import { FieldFrame, textBox, type FieldProps, type Named } from "./field"

export type InputProps = Omit<ComponentProps<typeof InputBehavior>, "className"> &
  FieldProps & { className?: string } & Named

export function Input(props: InputProps) {
  const { label, helpText, errorMessage, disabled, className, ...rest } = props as InputProps & FieldProps
  return (
    <FieldFrame layout="stacked" {...{ label, helpText, errorMessage, disabled }}>
      <InputBehavior {...rest} disabled={disabled} className={[textBox, "h-10", className].filter(Boolean).join(" ")} />
    </FieldFrame>
  )
}

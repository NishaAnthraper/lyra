// Contract: spec/components/textarea.md
import { Textarea as TextareaBehavior } from "@ui-sdk/react/textarea"
import type { ComponentProps } from "react"
import { FieldFrame, textBox, type FieldProps, type Named } from "./field"

export type TextareaProps = Omit<ComponentProps<typeof TextareaBehavior>, "className"> &
  FieldProps & { className?: string } & Named

export function Textarea(props: TextareaProps) {
  const { label, helpText, errorMessage, disabled, className, ...rest } = props as TextareaProps & FieldProps
  return (
    <FieldFrame layout="stacked" {...{ label, helpText, errorMessage, disabled }}>
      <TextareaBehavior
        {...rest}
        disabled={disabled}
        className={[textBox, "min-h-20 resize-y", className].filter(Boolean).join(" ")}
      />
    </FieldFrame>
  )
}

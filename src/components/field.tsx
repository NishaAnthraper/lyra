// Shared by the form components: label, help text and error message around a control.
import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/react/field"
import type { ReactNode } from "react"

export const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
export const labelText = "font-sans text-sm font-medium text-foreground"
export const mutedText = "m-0 font-sans text-sm font-normal text-muted-foreground"
export const errorText = "m-0 font-sans text-sm font-normal text-destructive"

// Look shared by Input and Textarea.
export const textBox =
  "box-border m-0 w-full rounded-md border border-solid border-input bg-background px-3 py-2 " +
  "font-sans text-sm font-normal text-foreground placeholder:text-muted-foreground " +
  "disabled:cursor-default disabled:opacity-50 aria-invalid:border-destructive " +
  focusRing

export type FieldProps = {
  label?: ReactNode
  helpText?: ReactNode
  errorMessage?: ReactNode
}

// Every control needs a name. An id counts, because a Label can point to it.
export type Named =
  | { label: ReactNode }
  | { "aria-label": string }
  | { "aria-labelledby": string }
  | { id: string }

type FrameProps = FieldProps & {
  disabled?: boolean
  // "stacked": label above the control. "inline": label beside it.
  layout: "stacked" | "inline"
  gap?: string
  // Lines the text up with a control taller than one line of text.
  textOffset?: string
  children: ReactNode
}

export function FieldFrame({ label, helpText, errorMessage, disabled, layout, gap = "gap-2", textOffset = "", children }: FrameProps) {
  const name = label ? <FieldLabel className={`${labelText} data-disabled:opacity-70`}>{label}</FieldLabel> : null
  const messages = (
    <>
      {helpText ? <FieldDescription className={mutedText}>{helpText}</FieldDescription> : null}
      {errorMessage ? (
        <FieldError match className={errorText}>{errorMessage}</FieldError>
      ) : (
        <FieldError className={errorText} />
      )}
    </>
  )

  return (
    <Field disabled={disabled} invalid={errorMessage ? true : undefined}>
      {layout === "stacked" ? (
        <div className="flex flex-col gap-1">
          {name}
          {children}
          {messages}
        </div>
      ) : (
        <div className={`flex items-start ${gap}`}>
          {children}
          <div className={`flex flex-col gap-1 empty:hidden ${textOffset}`}>
            {name}
            {messages}
          </div>
        </div>
      )}
    </Field>
  )
}

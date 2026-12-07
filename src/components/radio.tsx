// Contract: spec/components/radio.md
import { Radio as RadioBehavior, RadioGroup as RadioGroupBehavior, RadioIndicator } from "@ui-sdk/react/radio"
import type { ComponentProps, ReactNode } from "react"
import { FieldFrame, focusRing, labelText, type FieldProps } from "./field"

const circle =
  "relative box-border m-0 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-full " +
  "border border-solid border-primary bg-background p-0 after:absolute after:-inset-1.5 " +
  "data-disabled:cursor-default " +
  focusRing

export type RadioGroupProps = Omit<ComponentProps<typeof RadioGroupBehavior>, "className"> &
  FieldProps & { className?: string } & ({ label: ReactNode } | { "aria-label": string } | { "aria-labelledby": string })

export function RadioGroup(props: RadioGroupProps) {
  const { label, helpText, errorMessage, disabled, className, ...rest } = props as RadioGroupProps & FieldProps
  return (
    <FieldFrame layout="stacked" {...{ label, helpText, errorMessage, disabled }}>
      <RadioGroupBehavior
        {...rest}
        disabled={disabled}
        className={["flex flex-col gap-2", className].filter(Boolean).join(" ")}
      />
    </FieldFrame>
  )
}

export type RadioProps = Omit<ComponentProps<typeof RadioBehavior>, "className" | "children"> & {
  className?: string
} & ({ label: ReactNode } | { label?: undefined; "aria-label": string })

export function Radio({ label, className, ...props }: RadioProps) {
  return (
    <label className="flex items-center gap-2 has-data-disabled:opacity-50">
      <RadioBehavior {...props} className={[circle, className].filter(Boolean).join(" ")}>
        <RadioIndicator className="block size-2.5 rounded-full bg-primary forced-colors:border-4 forced-colors:border-solid" />
      </RadioBehavior>
      {label ? <span className={labelText}>{label}</span> : null}
    </label>
  )
}

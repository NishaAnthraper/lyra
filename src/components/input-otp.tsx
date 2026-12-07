// Contract: spec/components/input-otp.md
import { OTPInput, OTPInputGroup, OTPInputSeparator, OTPInputSlot } from "@ui-sdk/react/otp-input"
import { Fragment, type ComponentProps } from "react"
import { FieldFrame, type FieldProps, type Named } from "./field"
import { join } from "./overlay"

const slot =
  "relative box-border flex size-10 items-center justify-center border border-solid border-input bg-background " +
  "font-sans text-sm text-foreground not-first:-ms-px first:rounded-s-md last:rounded-e-md " +
  "data-active:z-10 data-active:outline-2 data-active:outline-solid data-active:outline-ring"

export type InputOTPProps = Omit<ComponentProps<typeof OTPInput>, "className" | "children" | "maxLength"> &
  FieldProps & {
    className?: string
    // Boxes per block, with a dot between blocks. Figma: Default [3, 3], No Dots [6], Two Dots [2, 2, 2].
    groups?: number[]
  } & Named

export function InputOTP(props: InputOTPProps) {
  const { label, helpText, errorMessage, disabled, className, groups = [3, 3], ...rest } = props as InputOTPProps & FieldProps
  const length = groups.reduce((total, size) => total + size, 0)
  let next = 0
  return (
    <FieldFrame layout="stacked" {...{ label, helpText, errorMessage, disabled }}>
      <OTPInput {...rest} disabled={disabled} maxLength={length} className={join("flex w-fit items-center data-disabled:opacity-50", className)}>
        {groups.map((size, group) => (
          <Fragment key={group}>
            {group > 0 ? (
              <OTPInputSeparator className="flex size-10 items-center justify-center text-sm text-foreground">•</OTPInputSeparator>
            ) : null}
            <OTPInputGroup className={join("flex", errorMessage ? "*:border-destructive" : undefined)}>
              {Array.from({ length: size }, () => next++).map((index) => (
                <OTPInputSlot key={index} index={index} className={slot} />
              ))}
            </OTPInputGroup>
          </Fragment>
        ))}
      </OTPInput>
    </FieldFrame>
  )
}

// Contract: spec/components/switch.md
import { Switch as SwitchBehavior, SwitchThumb } from "@ui-sdk/react/switch"
import type { ComponentProps } from "react"
import { FieldFrame, focusRing, type FieldProps, type Named } from "./field"

// The clear border keeps the track visible in Windows high-contrast mode.
const track =
  "box-border m-0 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center justify-start rounded-full " +
  "border-2 border-solid border-transparent bg-input p-0 data-checked:bg-primary " +
  "data-disabled:cursor-default data-disabled:opacity-50 " +
  focusRing

const knob =
  "block size-5 shrink-0 rounded-full bg-background shadow-lg forced-colors:border forced-colors:border-solid " +
  "data-checked:translate-x-5 rtl:data-checked:-translate-x-5"

export type SwitchProps = Omit<ComponentProps<typeof SwitchBehavior>, "className" | "children" | "onCheckedChange"> &
  FieldProps & {
    onCheckedChange?: (checked: boolean) => void
    className?: string
  } & Named

export function Switch(props: SwitchProps) {
  const { label, helpText, errorMessage, disabled, className, onCheckedChange, ...rest } = props as SwitchProps &
    FieldProps
  return (
    <FieldFrame layout="inline" gap="gap-3" textOffset="pt-0.5" {...{ label, helpText, errorMessage, disabled }}>
      <SwitchBehavior
        {...rest}
        disabled={disabled}
        onCheckedChange={onCheckedChange && ((checked) => onCheckedChange(checked))}
        className={[track, className].filter(Boolean).join(" ")}
      >
        <SwitchThumb className={knob} />
      </SwitchBehavior>
    </FieldFrame>
  )
}

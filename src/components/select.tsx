// Contract: spec/components/select.md
import {
  Select as BaseSelect,
  SelectContent,
  SelectGroup,
  SelectGroupLabel as BaseGroupLabel,
  SelectItem as BaseItem,
  SelectItemIndicator,
  SelectItemText,
  SelectSeparator as BaseSeparator,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/react/select"
import type { ComponentProps, JSXElementConstructor, ReactNode } from "react"
import { FieldFrame, type FieldProps, type Named } from "./field"
import { check, chevronDown } from "./icons"
import { fieldTrigger, groupLabel, listPanel, option, optionCheck, separator } from "./listbox"
import { join } from "./overlay"

// Lyra takes a plain class name; everything else is passed through.
type Styled<T extends JSXElementConstructor<any>> = Omit<ComponentProps<T>, "className"> & { className?: string }

export { SelectGroup }

export type SelectProps = FieldProps & {
  placeholder?: string
  value?: string | null
  defaultValue?: string
  onValueChange?: (value: string | null) => void
  name?: string
  required?: boolean
  disabled?: boolean
  className?: string
  children: ReactNode
} & Named

export function Select(props: SelectProps) {
  const { label, helpText, errorMessage, disabled, className, children, id, ...rest } = props as SelectProps & FieldProps & { id?: string; disabled?: boolean }
  const { "aria-label": ariaLabel, "aria-labelledby": labelledBy, ...root } = rest as { "aria-label"?: string; "aria-labelledby"?: string }
  return (
    <FieldFrame layout="stacked" {...{ label, helpText, errorMessage, disabled }}>
      <BaseSelect {...(root as ComponentProps<typeof BaseSelect>)} disabled={disabled}>
        <SelectTrigger id={id} aria-label={ariaLabel} aria-labelledby={labelledBy} className={join(fieldTrigger, className)}>
          <SelectValue />
          <span aria-hidden="true" className="inline-flex opacity-50">
            {chevronDown}
          </span>
        </SelectTrigger>
        <SelectContent className={join(listPanel, "min-w-(--anchor-width)")}>{children}</SelectContent>
      </BaseSelect>
    </FieldFrame>
  )
}

export function SelectItem({ className, children, ...props }: Omit<Styled<typeof BaseItem>, "children"> & { children?: ReactNode }) {
  return (
    <BaseItem {...props} className={join(option, className)}>
      <SelectItemIndicator className={optionCheck}>{check}</SelectItemIndicator>
      <SelectItemText>{children}</SelectItemText>
    </BaseItem>
  )
}

export function SelectLabel({ className, ...props }: Styled<typeof BaseGroupLabel>) {
  return <BaseGroupLabel {...props} className={join(groupLabel, className)} />
}

export function SelectSeparator({ className, ...props }: Styled<typeof BaseSeparator>) {
  return <BaseSeparator {...props} className={join(separator, className)} />
}

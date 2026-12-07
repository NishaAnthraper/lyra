// Contract: spec/components/combobox.md
import {
  Combobox as BaseCombobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxTrigger,
} from "@ui-sdk/react/combobox"
import { useId, useState, type ReactNode } from "react"
import { errorText, labelText, mutedText } from "./field"
import { check } from "./icons"
import { empty, fieldTrigger, listPanel, option, optionCheck, searchBox } from "./listbox"
import { join } from "./overlay"

export type ComboboxOption = { value: string; label: string; disabled?: boolean }

export type ComboboxProps = {
  label: ReactNode
  options: ComboboxOption[]
  placeholder: string
  searchLabel: string
  emptyMessage: ReactNode
  value?: string | null
  defaultValue?: string
  onValueChange?: (value: string | null) => void
  helpText?: ReactNode
  errorMessage?: ReactNode
  name?: string
  disabled?: boolean
  className?: string
}

const chevrons = (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0 opacity-50" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m5 6 3-3 3 3M5 10l3 3 3-3" />
  </svg>
)

export function Combobox(props: ComboboxProps) {
  const { label, options, placeholder, searchLabel, emptyMessage, helpText, errorMessage, className } = props
  const { value, defaultValue, onValueChange, name, disabled } = props
  const [button, setButton] = useState<HTMLButtonElement | null>(null)
  const [own, setOwn] = useState<string | null>(defaultValue ?? null)
  const [query, setQuery] = useState("")
  const id = useId()
  const chosen = value === undefined ? own : value
  const text = options.find((item) => item.value === chosen)?.label
  const shown = query ? options.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())) : options

  return (
    <div className="flex flex-col gap-1">
      <span id={`${id}-label`} className={labelText}>
        {label}
      </span>
      <BaseCombobox
        value={chosen}
        onValueChange={(next) => {
          setOwn(next as string | null)
          onValueChange?.(next as string | null)
        }}
        itemToLabel={(item) => options.find((entry) => entry.value === item)?.label ?? String(item)}
        name={name}
        disabled={disabled}
        query={query}
        onQueryChange={setQuery}
        onOpenChange={(open) => open && setQuery("")}
        // Give focus back to the button, unless the person has already moved somewhere else.
        onOpenChangeComplete={(open) => {
          const at = document.activeElement
          if (!open && (at === document.body || at?.closest("[data-slot=combobox-content]"))) button?.focus()
        }}
      >
        <ComboboxTrigger
          ref={setButton}
          aria-labelledby={`${id}-label ${id}-value`}
          aria-describedby={helpText || errorMessage ? `${id}-message` : undefined}
          aria-invalid={errorMessage ? true : undefined}
          className={join(fieldTrigger, "px-4 font-medium", className)}
        >
          <span id={`${id}-value`} className="truncate">
            {text ?? placeholder}
          </span>
          {chevrons}
        </ComboboxTrigger>
        <ComboboxContent anchor={button} className={join(listPanel, "w-(--anchor-width) min-w-52")}>
          <ComboboxInput autoFocus aria-label={searchLabel} placeholder={searchLabel} className={searchBox} />
          <ComboboxEmpty className={empty}>{emptyMessage}</ComboboxEmpty>
          <ComboboxList>
            {shown.map((item) => (
              <ComboboxItem key={item.value} value={item.value} label={item.label} disabled={item.disabled} className={option}>
                <ComboboxItemIndicator className={optionCheck}>{check}</ComboboxItemIndicator>
                {item.label}
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </BaseCombobox>
      {errorMessage ? (
        <p id={`${id}-message`} className={errorText}>
          {errorMessage}
        </p>
      ) : helpText ? (
        <p id={`${id}-message`} className={mutedText}>
          {helpText}
        </p>
      ) : null}
    </div>
  )
}

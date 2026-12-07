// Contract: spec/components/date-picker.md
import { Popover, PopoverContent, PopoverTrigger } from "@ui-sdk/react/popover"
import { useId, useState, type ReactNode } from "react"
import { Calendar } from "./calendar"
import { errorText, labelText, mutedText } from "./field"
import { fieldTrigger } from "./listbox"
import { floating, join } from "./overlay"

// Dates are written "2026-03-13". A range is a [start, end] pair.
type DateRange = [string, string]

type Shared = {
  label: ReactNode
  placeholder: string
  helpText?: ReactNode
  errorMessage?: ReactNode
  locale?: string
  min?: string
  max?: string
  name?: string
  disabled?: boolean
  className?: string
}

export type DatePickerProps = Shared &
  (
    | { mode?: "single"; value?: string | null; defaultValue?: string; onValueChange?: (value: string | null) => void }
    | { mode: "range"; value?: DateRange | null; defaultValue?: DateRange; onValueChange?: (value: DateRange | null) => void }
  )

const calendarIcon = (
  <svg aria-hidden="true" viewBox="0 0 18 18" className="size-4.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <rect x="2.5" y="3.5" width="13" height="12" rx="2" />
    <path d="M2.5 7.5h13M6 2v3M12 2v3" />
  </svg>
)

function format(date: string, locale?: string) {
  // Read as UTC so the day never shifts with the visitor's time zone.
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`))
}

export function DatePicker(props: DatePickerProps) {
  const { label, placeholder, helpText, errorMessage, locale, min, max, name, disabled, className, mode = "single" } = props
  const [own, setOwn] = useState<string | DateRange | null>(props.defaultValue ?? null)
  const [open, setOpen] = useState(false)
  const id = useId()
  const value = props.value === undefined ? own : props.value
  const dates = Array.isArray(value) ? value : value ? [value] : []

  function choose(next: unknown) {
    const picked = next as string | DateRange | null
    setOwn(picked)
    ;(props.onValueChange as ((value: unknown) => void) | undefined)?.(picked)
    if (picked) setOpen(false)
  }

  return (
    <div className="flex flex-col gap-1">
      <span id={`${id}-label`} className={labelText}>
        {label}
      </span>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          disabled={disabled}
          aria-labelledby={`${id}-label ${id}-value`}
          aria-describedby={helpText || errorMessage ? `${id}-message` : undefined}
          data-invalid={errorMessage ? "" : undefined}
          className={join(fieldTrigger, "px-4 data-invalid:border-destructive", className)}
        >
          <span id={`${id}-value`} className={dates.length ? "truncate" : "truncate text-muted-foreground"}>
            {dates.length ? dates.map((date) => format(date, locale)).join(" – ") : placeholder}
          </span>
          {calendarIcon}
        </PopoverTrigger>
        <PopoverContent
          sideOffset={4}
          // Start on the chosen day (or today), not on the "previous month" button.
          initialFocus="[data-slot=calendar-day][tabindex='0']"
          aria-labelledby={`${id}-label`} className={join(floating, "w-fit border-0 p-0")}
        >
          <Calendar
            aria-labelledby={`${id}-label`}
            {...{ locale, min, max }}
            mode={mode}
            value={value as never}
            onValueChange={choose}
          />
        </PopoverContent>
      </Popover>
      {name ? dates.map((date, index) => <input key={index} type="hidden" name={name} value={date} />) : null}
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

// Contract: spec/components/calendar.md
import {
  Calendar as BaseCalendar,
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
} from "@ui-sdk/react/calendar"
import type { ComponentProps } from "react"
import { chevronEnd, chevronStart } from "./icons"
import { join } from "./overlay"

const step =
  "m-0 box-border inline-flex size-6 cursor-pointer items-center justify-center rounded-md border border-solid border-border " +
  "bg-transparent p-0 text-foreground hover:bg-muted data-disabled:cursor-default data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring"

// Figma "Days": default, hover, disabled, current (a chosen date) and selected (inside a range).
const day =
  // The day is a table cell, so it keeps the table's own layout.
  "box-border size-9 cursor-pointer rounded-md p-0 text-center align-middle " +
  "font-sans text-sm text-foreground hover:bg-muted data-today:underline data-today:underline-offset-4 " +
  "data-outside:opacity-30 data-disabled:cursor-default data-disabled:opacity-30 data-unavailable:line-through " +
  "data-selected:not-data-range-middle:bg-primary data-selected:not-data-range-middle:text-primary-foreground " +
  "data-range-middle:rounded-none data-range-middle:bg-muted " +
  "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-1 focus-visible:outline-ring"

export type CalendarProps = Omit<ComponentProps<typeof BaseCalendar>, "className" | "children"> & { className?: string }

export function Calendar({ className, ...props }: CalendarProps) {
  const frame = "box-border inline-flex w-fit flex-col gap-4 rounded-lg border border-solid border-border bg-background p-2 font-sans text-foreground"
  return (
    <BaseCalendar {...props} className={join(frame, className)}>
      <div className="flex items-center justify-between px-2 pt-1">
        <CalendarPrevious className={step}>{chevronStart}</CalendarPrevious>
        <CalendarHeading className="m-0 text-sm font-medium" />
        <CalendarNext className={step}>{chevronEnd}</CalendarNext>
      </div>
      <CalendarGrid className="border-collapse">
        <CalendarWeekdays>
          {(index) => <CalendarWeekday index={index} className="h-6 w-9 p-0 text-sm font-normal text-muted-foreground" />}
        </CalendarWeekdays>
        <CalendarWeeks>{(cell) => <CalendarDay value={cell.date} className={day} />}</CalendarWeeks>
      </CalendarGrid>
    </BaseCalendar>
  )
}

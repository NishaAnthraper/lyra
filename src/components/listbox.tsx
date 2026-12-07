// Looks shared by Select, Combobox and Command lists. Matches Figma "Menu Item".
import { floating, join } from "./overlay"

export const listPanel = join(floating, "box-border overflow-y-auto p-1")

export const option =
  "relative box-border flex min-h-8 w-full cursor-default items-center gap-2 rounded-xs py-1.5 pe-2 ps-8 text-sm " +
  "text-popover-foreground outline-none select-none " +
  "data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-50 " +
  // Focus stays in the trigger or search box, so the ring follows the highlighted row.
  "data-highlighted:outline-2 data-highlighted:outline-solid data-highlighted:-outline-offset-2 data-highlighted:outline-ring"

export const optionCheck = "absolute start-2 inline-flex size-4 items-center justify-center"
export const groupLabel = "flex h-8 items-center ps-8 text-sm font-semibold text-popover-foreground"
export const separator = "my-1 h-px border-0 bg-border"
export const empty = "px-2 py-1.5 text-sm text-muted-foreground empty:hidden"
export const searchBox =
  "box-border m-0 h-8 w-full rounded-xs border-0 border-b border-solid border-border bg-transparent px-2 font-sans text-sm " +
  "text-popover-foreground outline-none placeholder:text-muted-foreground"

export const fieldTrigger =
  "box-border m-0 flex h-10 w-full cursor-pointer items-center justify-between gap-2.5 rounded-md border border-solid " +
  "border-input bg-background px-3 py-2 text-start font-sans text-sm font-normal text-foreground " +
  "data-disabled:cursor-default data-disabled:opacity-50 aria-invalid:border-destructive " +
  "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring"

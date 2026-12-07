// Looks shared by the overlay components.
export const join = (...classes: (string | undefined)[]) => classes.filter(Boolean).join(" ")

const fade =
  "transition-opacity duration-200 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none"

export const backdrop = "fixed inset-0 z-50 m-0 size-auto border-0 bg-overlay p-0"
export const backdropFade = join(backdrop, fade)

export const modal = join(
  "fixed inset-0 z-50 m-auto box-border flex h-fit max-h-[calc(100dvh-(--spacing(8)))] w-128 max-w-[calc(100%-(--spacing(8)))]",
  "flex-col gap-4 overflow-y-auto rounded-lg border border-solid border-border bg-background p-6 font-sans text-foreground",
  fade,
)

// Popover, Hover Card and Tooltip float next to the thing that opened them.
export const floating = join(
  "m-0 box-border rounded-md border border-solid border-border bg-popover font-sans text-popover-foreground shadow-md",
  fade,
)

export const title = "m-0 text-lg font-semibold text-foreground"
export const description = "m-0 text-sm text-muted-foreground"
export const smallTitle = "m-0 text-base font-medium text-popover-foreground"
export const header = "flex flex-col gap-1.5"
export const footer = "flex justify-end gap-2"
export const closeX =
  "absolute end-3 top-3 m-0 inline-flex size-6 cursor-pointer items-center justify-center rounded-sm border-0 " +
  "bg-transparent p-0 text-foreground opacity-70 hover:opacity-100 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

export const xIcon = (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="m4 4 8 8M12 4l-8 8" />
  </svg>
)

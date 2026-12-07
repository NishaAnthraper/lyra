// Contract: spec/components/table.md
import type { ComponentProps } from "react"
import { join } from "./overlay"

const cell = "p-3 text-start text-sm text-foreground"

export function Table({ className, ...props }: ComponentProps<"table">) {
  return <table {...props} className={join("w-full border-collapse font-sans", className)} />
}

export function TableCaption({ className, ...props }: ComponentProps<"caption">) {
  return <caption {...props} className={join("caption-bottom pt-3 text-sm text-muted-foreground", className)} />
}

export function TableHeader({ className, ...props }: ComponentProps<"thead">) {
  return <thead {...props} className={join("", className)} />
}

export function TableBody({ className, ...props }: ComponentProps<"tbody">) {
  return <tbody {...props} className={join("[&>tr:last-child]:border-0", className)} />
}

export function TableFooter({ className, ...props }: ComponentProps<"tfoot">) {
  return <tfoot {...props} className={join("bg-muted font-medium [&>tr]:border-0", className)} />
}

export function TableRow({ className, ...props }: ComponentProps<"tr">) {
  return <tr {...props} className={join("border-0 border-b border-solid border-border", className)} />
}

export function TableHead({ className, ...props }: ComponentProps<"th">) {
  return <th {...props} className={join(join(cell, "font-medium text-muted-foreground"), className)} />
}

export function TableCell({ className, ...props }: ComponentProps<"td">) {
  return <td {...props} className={join(cell, className)} />
}

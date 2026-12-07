// Contract: spec/components/card.md
import type { ComponentProps } from "react"

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base)

export function Card({ className, ...props }: ComponentProps<"div">) {
  const base = "flex flex-col rounded-lg border border-solid border-border bg-card font-sans text-card-foreground shadow-xs"
  return <div {...props} className={join(base, className)} />
}

export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={join("flex flex-col gap-1 p-6", className)} />
}

export function CardTitle({ level = 3, className, ...props }: ComponentProps<"h3"> & { level?: 2 | 3 | 4 | 5 | 6 }) {
  const Heading = `h${level}` as const
  return <Heading {...props} className={join("m-0 text-xl font-semibold", className)} />
}

export function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return <p {...props} className={join("m-0 text-sm text-muted-foreground", className)} />
}

export function CardContent({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={join("flex flex-col gap-2 px-6 pb-6 text-sm text-muted-foreground", className)} />
}

export function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={join("flex justify-end gap-2 px-6 pb-6", className)} />
}

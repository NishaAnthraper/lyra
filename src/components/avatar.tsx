// Contract: spec/components/avatar.md
import { Avatar as AvatarBehavior, AvatarFallback, AvatarImage } from "@ui-sdk/react/avatar"
import type { ComponentProps } from "react"

const base =
  "relative inline-flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted " +
  "font-sans text-sm font-semibold text-foreground"

export type AvatarProps = Omit<ComponentProps<typeof AvatarBehavior>, "className" | "children"> & {
  name: string
  initials: string
  src?: string
  className?: string
}

export function Avatar({ name, initials, src, className, ...props }: AvatarProps) {
  return (
    <AvatarBehavior {...props} className={[base, className].filter(Boolean).join(" ")}>
      {src ? <AvatarImage src={src} alt={name} className="absolute inset-0 size-full object-cover" /> : null}
      <AvatarFallback>
        <span aria-hidden="true">{initials}</span>
        <span className="sr-only">{name}</span>
      </AvatarFallback>
    </AvatarBehavior>
  )
}

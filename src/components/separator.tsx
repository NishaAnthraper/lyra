// Contract: spec/components/separator.md
import { Separator as SeparatorBehavior } from "@ui-sdk/react/separator"
import type { ComponentProps } from "react"

const base =
  "m-0 shrink-0 border-0 bg-border " +
  "data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full " +
  "data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch"

export type SeparatorProps = Omit<ComponentProps<typeof SeparatorBehavior>, "className"> & { className?: string }

export function Separator({ className, ...props }: SeparatorProps) {
  return <SeparatorBehavior {...props} className={[base, className].filter(Boolean).join(" ")} />
}

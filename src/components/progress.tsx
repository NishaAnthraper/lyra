// Contract: spec/components/progress.md
import { Progress as ProgressBehavior, ProgressIndicator, ProgressTrack } from "@ui-sdk/react/progress"
import type { ComponentProps } from "react"

export type ProgressProps = Omit<ComponentProps<typeof ProgressBehavior>, "className" | "children" | "value"> & {
  value: number
  className?: string
} & ({ "aria-label": string } | { "aria-labelledby": string })

export function Progress({ className, ...props }: ProgressProps) {
  return (
    <ProgressBehavior {...props} className={["w-full", className].filter(Boolean).join(" ")}>
      <ProgressTrack className="relative h-4 overflow-hidden rounded-full bg-secondary">
        <ProgressIndicator className="absolute inset-y-0 start-0 bg-primary forced-colors:border-b-8 forced-colors:border-solid" />
      </ProgressTrack>
    </ProgressBehavior>
  )
}

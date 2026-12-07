// Contract: spec/components/slider.md
import { Slider as BaseSlider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from "@ui-sdk/react/slider"
import type { ComponentProps, JSXElementConstructor } from "react"
import { join } from "./overlay"

// Lyra takes a plain class name; everything else is passed through.
type Styled<T extends JSXElementConstructor<any>> = Omit<ComponentProps<T>, "className"> & { className?: string }

// The 20px thumb gets a 24px press area (R-12).
const thumb =
  "box-border block size-5 rounded-full border-2 border-solid border-primary bg-background after:absolute after:-inset-1 " +
  "has-focus-visible:outline-2 has-focus-visible:outline-solid has-focus-visible:outline-offset-2 has-focus-visible:outline-ring focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring"

export type SliderProps = Omit<Styled<typeof BaseSlider>, "children"> & {
  // One name per thumb: ["Price"] or ["Lowest price", "Highest price"].
  thumbLabels: string[]
}

export function Slider({ thumbLabels, className, ...props }: SliderProps) {
  return (
    <BaseSlider {...props} className={join("w-full data-disabled:opacity-50", className)}>
      <SliderControl className="relative flex h-6 w-full cursor-pointer touch-none items-center">
        <SliderTrack className="relative h-2 w-full rounded-full bg-secondary">
          <SliderIndicator className="rounded-full bg-primary" />
          {thumbLabels.map((name, index) => (
            <SliderThumb key={name} index={index} aria-label={name} className={thumb} />
          ))}
        </SliderTrack>
      </SliderControl>
    </BaseSlider>
  )
}

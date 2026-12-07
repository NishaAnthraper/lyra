// Contract: spec/components/carousel.md
import {
  Carousel as BaseCarousel,
  CarouselContent,
  CarouselItem as BaseItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from "@ui-sdk/react/carousel"
import type { ComponentProps, JSXElementConstructor, ReactNode } from "react"
import { join } from "./overlay"

// Lyra takes a plain class name; everything else is passed through.
type Styled<T extends JSXElementConstructor<any>> = Omit<ComponentProps<T>, "className"> & { className?: string }

const step =
  "m-0 box-border inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-solid " +
  "border-border bg-background p-0 text-foreground shadow-xs hover:bg-accent " +
  "data-disabled:cursor-default data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring"

function Arrow({ d }: { d: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 rtl:rotate-180" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  )
}

export type CarouselProps = Omit<Styled<typeof BaseCarousel>, "children"> & {
  "aria-label": string
  previousLabel: string
  nextLabel: string
  children?: ReactNode
}

export function Carousel({ previousLabel, nextLabel, className, children, ...props }: CarouselProps) {
  return (
    <BaseCarousel {...props} className={join("flex w-full items-center gap-6 font-sans", className)}>
      <CarouselPrevious aria-label={previousLabel} className={step}>
        <Arrow d="M13 8H3m4-4L3 8l4 4" />
      </CarouselPrevious>
      <CarouselViewport className="min-w-0 flex-1 overflow-hidden rounded-md focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring">
        <CarouselContent className="flex">{children}</CarouselContent>
      </CarouselViewport>
      <CarouselNext aria-label={nextLabel} className={step}>
        <Arrow d="M3 8h10M9 4l4 4-4 4" />
      </CarouselNext>
    </BaseCarousel>
  )
}

export function CarouselItem({ className, children, ...props }: Omit<Styled<typeof BaseItem>, "children"> & { children?: ReactNode }) {
  return (
    <BaseItem {...props} className="min-w-0 shrink-0 grow-0 basis-full">
      <div className={join("box-border flex aspect-square items-center justify-center rounded-md border border-solid border-border bg-card text-card-foreground", className)}>
        {children}
      </div>
    </BaseItem>
  )
}

// Contract: spec/components/accordion.md
import { Accordion, AccordionHeader, AccordionItem as BaseItem, AccordionPanel as BasePanel, AccordionTrigger as BaseTrigger } from "@ui-sdk/react/accordion"
import type { ComponentProps, JSXElementConstructor, ReactNode } from "react"
import { chevronDown } from "./icons"
import { join } from "./overlay"

// Lyra takes a plain class name; everything else is passed through.
type Styled<T extends JSXElementConstructor<any>> = Omit<ComponentProps<T>, "className"> & { className?: string }

export { Accordion }

export function AccordionItem({ className, ...props }: Styled<typeof BaseItem>) {
  return <BaseItem {...props} className={join("border-0 border-b border-solid border-border", className)} />
}

const trigger =
  "group m-0 flex w-full cursor-pointer items-center justify-between gap-4.5 rounded-sm border-0 bg-transparent px-0 py-4 " +
  "text-start font-sans text-base font-medium text-foreground hover:underline " +
  "data-disabled:cursor-default data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

type TriggerProps = Omit<Styled<typeof BaseTrigger>, "children"> & { level?: 2 | 3 | 4 | 5 | 6; children?: ReactNode }

export function AccordionTrigger({ level = 3, className, children, ...props }: TriggerProps) {
  const Heading = `h${level}` as const
  return (
    <AccordionHeader render={<Heading />} className="m-0">
      <BaseTrigger {...props} className={join(trigger, className)}>
        {children}
        <span aria-hidden="true" className="inline-flex group-data-open:rotate-180">
          {chevronDown}
        </span>
      </BaseTrigger>
    </AccordionHeader>
  )
}

export function AccordionPanel({ className, ...props }: Styled<typeof BasePanel>) {
  return <BasePanel {...props} className={join("pb-4 font-sans text-sm text-foreground", className)} />
}

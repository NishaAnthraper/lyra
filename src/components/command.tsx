// Contract: spec/components/command.md
import {
  Command as BaseCommand,
  CommandEmpty as BaseEmpty,
  CommandGroup,
  CommandGroupLabel as BaseGroupLabel,
  CommandInput as BaseInput,
  CommandItem as BaseItem,
  CommandList,
  CommandSeparator as BaseSeparator,
} from "@ui-sdk/react/command"
import type { ComponentProps, JSXElementConstructor, ReactNode } from "react"
import { empty, groupLabel, option, searchBox, separator } from "./listbox"
import { join } from "./overlay"

// Lyra takes a plain class name; everything else is passed through.
type Styled<T extends JSXElementConstructor<any>> = Omit<ComponentProps<T>, "className"> & { className?: string }

// The Command sits on the page, so its keyboard ring waits until you are in it.
const quietUntilFocused = "[[data-slot=command]:not(:focus-within)_&]:outline-0"

export { CommandGroup, CommandList }

export function Command({ className, ...props }: Styled<typeof BaseCommand>) {
  return <BaseCommand {...props} className={join("box-border flex w-112 max-w-full flex-col rounded-md border border-solid border-border bg-popover p-1 font-sans text-popover-foreground shadow-md", className)} />
}

export function CommandInput({ className, ...props }: Styled<typeof BaseInput> & { "aria-label": string }) {
  return <BaseInput {...props} className={join(searchBox, className)} />
}

export function CommandItem({ icon, shortcut, className, children, ...props }: Omit<Styled<typeof BaseItem>, "children"> & { icon?: ReactNode; shortcut?: string; children?: ReactNode }) {
  return (
    <BaseItem {...props} className={join(option, quietUntilFocused, className)}>
      {icon ? (
        <span aria-hidden="true" className="absolute start-2 inline-flex size-4 *:size-full">
          {icon}
        </span>
      ) : null}
      <span className="flex-1 truncate">{children}</span>
      {shortcut ? <span className="text-xs opacity-60">{shortcut}</span> : null}
    </BaseItem>
  )
}

export function CommandEmpty({ className, ...props }: Styled<typeof BaseEmpty>) {
  return <BaseEmpty {...props} className={join(empty, className)} />
}

export function CommandGroupLabel({ className, ...props }: Styled<typeof BaseGroupLabel>) {
  return <BaseGroupLabel {...props} className={join(groupLabel, className)} />
}

export function CommandSeparator({ className, ...props }: Styled<typeof BaseSeparator>) {
  return <BaseSeparator {...props} className={join(separator, className)} />
}

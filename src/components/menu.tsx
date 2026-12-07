// Contract: spec/components/menu.md
import {
  Menu,
  MenuCheckboxItem as BaseCheckboxItem,
  MenuContent as BaseContent,
  MenuContextTrigger,
  MenuGroup,
  MenuGroupLabel,
  MenuItem as BaseItem,
  MenuItemIndicator,
  MenuRadioGroup,
  MenuRadioItem as BaseRadioItem,
  MenuSeparator as BaseSeparator,
  MenuSub,
  MenuSubContent as BaseSubContent,
  MenuSubTrigger as BaseSubTrigger,
  MenuTrigger,
} from "@ui-sdk/react/menu"
import { Menubar as BaseMenubar } from "@ui-sdk/react/menubar"
import type { ComponentProps, JSXElementConstructor, ReactNode } from "react"
import { check, chevronEnd } from "./icons"
import { floating, join } from "./overlay"

// Lyra takes a plain class name; everything else is passed through.
type Styled<T extends JSXElementConstructor<any>> = Omit<ComponentProps<T>, "className"> & { className?: string }

export { Menu as DropdownMenu, Menu as ContextMenu, Menu as MenubarMenu, MenuGroup, MenuRadioGroup, MenuSub }
export { MenuTrigger as DropdownMenuTrigger, MenuContextTrigger as ContextMenuTrigger }

const panel = join(floating, "w-56 overflow-y-auto p-1")

const item =
  "relative box-border flex h-8 w-full cursor-default items-center gap-2 rounded-xs px-2 py-1.5 text-sm " +
  "text-popover-foreground outline-none select-none " +
  "data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-50 " +
  "focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-ring"

export function MenuContent({ className, ...props }: Styled<typeof BaseContent>) {
  return <BaseContent {...props} className={join(panel, className)} />
}

export function MenuSubContent({ className, ...props }: Styled<typeof BaseSubContent>) {
  return <BaseSubContent {...props} className={join(panel, className)} />
}

type ItemExtras = {
  icon?: ReactNode
  shortcut?: string
  // Lines the text up with items that have a checkmark or icon.
  inset?: boolean
  children?: ReactNode
}

function ItemContent({ icon, shortcut, children }: Omit<ItemExtras, "inset">) {
  return (
    <>
      {icon ? (
        <span aria-hidden="true" className="inline-flex size-4 shrink-0 *:size-full">
          {icon}
        </span>
      ) : null}
      <span className="flex-1 truncate">{children}</span>
      {shortcut ? <span className="text-xs opacity-60">{shortcut}</span> : null}
    </>
  )
}

export function MenuItem({ icon, shortcut, inset, className, children, ...props }: Omit<Styled<typeof BaseItem>, "children"> & ItemExtras) {
  return (
    <BaseItem {...props} className={join(item, inset ? "ps-8" : undefined, className)}>
      <ItemContent icon={icon} shortcut={shortcut}>
        {children}
      </ItemContent>
    </BaseItem>
  )
}

export function MenuSubTrigger({ icon, inset, className, children, ...props }: Omit<Styled<typeof BaseSubTrigger>, "children"> & Omit<ItemExtras, "shortcut">) {
  return (
    <BaseSubTrigger {...props} className={join(item, inset ? "ps-8" : undefined, className)}>
      <ItemContent icon={icon}>{children}</ItemContent>
      {chevronEnd}
    </BaseSubTrigger>
  )
}

const indicator = "absolute start-2 inline-flex size-4 items-center justify-center"

export function MenuCheckboxItem({ className, children, ...props }: Omit<Styled<typeof BaseCheckboxItem>, "children"> & { children?: ReactNode }) {
  return (
    <BaseCheckboxItem {...props} className={join(item, "ps-8", className)}>
      <MenuItemIndicator className={indicator}>{check}</MenuItemIndicator>
      {children}
    </BaseCheckboxItem>
  )
}

export function MenuRadioItem({ className, children, ...props }: Omit<Styled<typeof BaseRadioItem>, "children"> & { children?: ReactNode }) {
  return (
    <BaseRadioItem {...props} className={join(item, "ps-8", className)}>
      <MenuItemIndicator className={indicator}>
        <span className="size-1.5 rounded-full bg-current" />
      </MenuItemIndicator>
      {children}
    </BaseRadioItem>
  )
}

export function MenuLabel({ inset, className, ...props }: Styled<typeof MenuGroupLabel> & { inset?: boolean }) {
  const look = "flex h-8 items-center px-2 text-sm font-semibold text-popover-foreground"
  return <MenuGroupLabel {...props} className={join(look, inset ? "ps-8" : undefined, className)} />
}

export function MenuSeparator({ className, ...props }: Styled<typeof BaseSeparator>) {
  return <BaseSeparator {...props} className={join("my-1 h-px border-0 bg-border", className)} />
}

type MenubarProps = Styled<typeof BaseMenubar> & ({ "aria-label": string } | { "aria-labelledby": string })

export function Menubar({ className, ...props }: MenubarProps) {
  const look = "box-border inline-flex h-10 items-center gap-1 rounded-md border border-solid border-border bg-background p-1"
  return <BaseMenubar {...props} className={join(look, className)} />
}

const menubarTrigger =
  "m-0 box-border inline-flex h-8 cursor-pointer items-center rounded-md border-0 bg-transparent px-3 py-1.5 " +
  "font-sans text-sm font-medium text-foreground data-open:bg-accent data-open:text-accent-foreground " +
  "hover:bg-accent data-disabled:cursor-default data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

export function MenubarTrigger({ className, ...props }: Styled<typeof MenuTrigger>) {
  return <MenuTrigger {...props} className={join(menubarTrigger, className)} />
}

// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=612-5294
// source=src/components/button.tsx
// component=Button
import figma from "figma"

const instance = figma.selectedInstance

const variant = instance.getEnum("Variant", {
  default: "default",
  outline: "outline",
  secondary: "secondary",
  destructive: "destructive",
  ghost: "ghost",
  link: "link",
})
const size = instance.getEnum("Size", { default: "md", sm: "sm", lg: "lg", icon: "icon" })
const disabled = instance.getEnum("State", { default: false, hover: false, focus: false, disabled: true })

function icon(name: string) {
  const swapped = instance.getInstanceSwap(name)
  return swapped && swapped.type === "INSTANCE" ? swapped.executeTemplate().example : undefined
}

const iconOnly = size === "icon"
const label = iconOnly ? icon("Left Icon") : instance.getString("Label")
const leftIcon = !iconOnly && instance.getBoolean("Show Left Icon") ? icon("Left Icon") : undefined
const rightIcon = !iconOnly && instance.getBoolean("Show Right Icon") ? icon("Right Icon") : undefined

export default {
  id: "button",
  imports: ['import { Button } from "lyra-kit"'],
  example: figma.code`<Button${variant === "default" ? "" : ` variant="${variant}"`}${size === "md" ? "" : ` size="${size}"`}${disabled ? " disabled" : ""}${iconOnly ? ' aria-label="Describe the action"' : ""}${leftIcon ? figma.code` leftIcon={${leftIcon}}` : ""}${rightIcon ? figma.code` rightIcon={${rightIcon}}` : ""}>${label ?? ""}</Button>`,
  metadata: { nestable: true },
}

// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2740-597
// source=src/components/menu.tsx
// component=MenuItem
import figma from "figma"

const instance = figma.selectedInstance
const state = instance.getEnum("State", {
  "Default Item": "item",
  "Disabled Default Item": "disabled",
  Label: "label",
  "Label with Inset": "label-inset",
  Separator: "separator",
  "Simple Item": "inset",
  "Disabled Simple Item": "inset-disabled",
  Checked: "checkbox",
  "Selected Radio": "radio",
  "Scroll Up": "other",
  "Scroll Down": "other",
  "Default Without Left Icon": "item",
  "Disabled Default Without Left Icon": "disabled",
  "Command Header": "other",
})
const label = instance.getString("Label")
const code = {
  item: `<MenuItem>${label}</MenuItem>`,
  disabled: `<MenuItem disabled>${label}</MenuItem>`,
  inset: `<MenuItem inset>${label}</MenuItem>`,
  "inset-disabled": `<MenuItem inset disabled>${label}</MenuItem>`,
  label: `<MenuLabel>${label}</MenuLabel>`,
  "label-inset": `<MenuLabel inset>${label}</MenuLabel>`,
  separator: "<MenuSeparator />",
  checkbox: `<MenuCheckboxItem value="value" defaultChecked>${label}</MenuCheckboxItem>`,
  radio: `<MenuRadioItem value="value">${label}</MenuRadioItem>`,
  other: "{/* Used by Select and Command */}",
}[state as string]

export default {
  id: "menu-item",
  imports: ['import { MenuCheckboxItem, MenuItem, MenuLabel, MenuRadioItem, MenuSeparator } from "lyra-kit"'],
  example: figma.code`${code}`,
  metadata: { nestable: true },
}

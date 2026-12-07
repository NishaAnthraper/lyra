// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=6637-986
// source=src/components/radio.tsx
// component=RadioGroup
import figma from "figma"

const instance = figma.selectedInstance
const withHelp = instance.getEnum("Variant", { Default: false, "With Help Text": true, "With Error": false })
const withError = instance.getEnum("Variant", { Default: false, "With Help Text": false, "With Error": true })
const labelLayer = instance.findInstance("Label Text")
const helpLayer = instance.findText("Help Text")
const errorLayer = instance.findText("Error Text")

const label = labelLayer.type === "INSTANCE" ? labelLayer.getString("Label Text") : ""
const help = withHelp && helpLayer.type === "TEXT" ? ` helpText="${helpLayer.textContent}"` : ""
const error = withError && errorLayer.type === "TEXT" ? ` errorMessage="${errorLayer.textContent}"` : ""

let selected = ""
let radios = ""
const layers = instance.findLayers((layer) => layer.type === "INSTANCE" && layer.name === "Radio")
layers.forEach((layer, index) => {
  if (layer.type !== "INSTANCE") return
  const value = `option-${index + 1}`
  if (layer.getEnum("Checked", { true: true, false: false })) selected = ` defaultValue="${value}"`
  const off = layer.getEnum("Disabled", { false: false, true: true }) ? " disabled" : ""
  radios += `\n  <Radio value="${value}" label="${layer.getString("Label Text")}"${off} />`
})

export default {
  id: "radio-group",
  imports: ['import { Radio, RadioGroup } from "lyra-kit"'],
  example: figma.code`<RadioGroup label="${label}"${selected}${help}${error}>${radios}\n</RadioGroup>`,
  metadata: { nestable: true },
}

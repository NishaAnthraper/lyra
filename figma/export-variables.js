// Run this inside the Lyra Figma file (through the Figma MCP "use_figma" tool).
// It only reads. Save what it returns to a file, then run:
//   node figma/import-export.mjs that-file.json && npm run tokens
const collections = await figma.variables.getLocalVariableCollectionsAsync()
const variables = await figma.variables.getLocalVariablesAsync()
const byId = Object.fromEntries(variables.map((v) => [v.id, v]))
const hex = (n) => Math.round(n * 255).toString(16).padStart(2, "0")
const color = (c) => "#" + hex(c.r) + hex(c.g) + hex(c.b) + (c.a !== undefined && c.a < 1 ? hex(c.a) : "")
const encode = (x) => {
  if (x && x.type === "VARIABLE_ALIAS") return "{" + byId[x.id].name + "}"
  return x && typeof x === "object" ? color(x) : x
}
const out = {}
for (const c of collections) {
  out[c.name] = {}
  for (const id of c.variableIds) {
    const values = c.modes.map((m) => encode(byId[id].valuesByMode[m.modeId]))
    out[c.name][byId[id].name] = values.length === 1 ? values[0] : values
  }
}
out.Modes = Object.fromEntries(collections.map((c) => [c.name, c.modes.map((m) => m.name)]))
out.Effects = {}
for (const style of await figma.getLocalEffectStylesAsync()) {
  if (!style.name.includes("shadow")) continue
  out.Effects[style.name] = style.effects.filter((e) => e.visible !== false).map((e) => ({
    type: e.type, x: e.offset.x, y: e.offset.y, blur: e.radius, spread: e.spread || 0,
    color: "#" + hex(e.color.r) + hex(e.color.g) + hex(e.color.b) + hex(e.color.a),
  }))
}
return JSON.stringify(out)

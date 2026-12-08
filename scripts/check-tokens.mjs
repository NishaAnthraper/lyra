// TOK: every Figma token is in the CSS. CON: contrast in Light and Dark.
import { readFileSync } from "node:fs"
import { cssName, themeCss } from "./tokens.mjs"

const figma = JSON.parse(readFileSync(new URL("../figma/variables.json", import.meta.url), "utf8"))
const css = readFileSync(new URL("../src/styles/theme.css", import.meta.url), "utf8")
const failures = []
const gaps = []

if (css !== themeCss()) failures.push("theme.css is out of date. Run: npm run tokens")

const block = (title) => {
  const body = css.split(`/* ${title} */`)[1].split("}")[0]
  return Object.fromEntries([...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]))
}
const primitives = block("Primitives")
const themes = { light: block("Theme: light"), dark: block("Theme: dark") }

for (const name of Object.keys(figma.Primitives)) {
  if (!(cssName(name) in primitives)) failures.push(`Missing primitive ${name}`)
}
for (const name of Object.keys(figma.Theme)) {
  for (const [mode, values] of Object.entries(themes)) {
    if (!(cssName(name) in values)) failures.push(`Missing ${mode} role ${name}`)
  }
}

// Each extra brand overrides some roles on top of the default themes, so check the merged result.
for (const [, slug] of css.matchAll(/\/\* Brand ([\w-]+): light \*\//g)) {
  for (const mode of ["light", "dark"]) {
    themes[`${slug} ${mode}`] = { ...themes[mode], ...block(`Brand ${slug}: ${mode}`) }
  }
}
for (const name of Object.keys(figma.Theme)) {
  for (const [mode, values] of Object.entries(themes)) {
    if (!(cssName(name) in values)) failures.push(`Missing ${mode} role ${name}`)
  }
}

// Resolve a token to red, green, blue, alpha.
function color(value, theme) {
  const alias = value.match(/^var\((--[\w-]+)\)$/)
  if (alias) return color(theme[alias[1]] ?? primitives[alias[1]], theme)
  const [r, g, b, a = 255] = value.slice(1).match(/../g).map((h) => parseInt(h, 16))
  return [r, g, b, a / 255]
}
const over = ([r, g, b, a], base) => [r, g, b].map((v, i) => v * a + base[i] * (1 - a))
const luminance = (rgb) =>
  rgb
    .map((v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0)
const ratio = (a, b) => {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (high + 0.05) / (low + 0.05)
}

// [text or edge, surface it sits on, minimum, fade of the whole control]
const pairs = [
  ["foreground", "background", 4.5],
  ["card-foreground", "card", 4.5],
  ["popover-foreground", "popover", 4.5],
  ["muted-foreground", "background", 4.5],
  ["muted-foreground", "muted", 4.5],
  ["primary", "background", 4.5], // link Button
  ["primary-foreground", "primary", 4.5],
  ["primary-foreground", "primary-hover", 4.5],
  ["secondary-foreground", "secondary", 4.5],
  ["secondary-foreground", "secondary", 4.5, 0.8], // secondary Button hover
  ["accent-foreground", "accent", 4.5],
  ["destructive-foreground", "destructive", 4.5],
  ["destructive-foreground", "destructive-hover", 4.5],
  ["sidebar-foreground", "sidebar-background", 4.5],
  ["sidebar-primary-foreground", "sidebar-primary", 4.5],
  ["sidebar-accent-foreground", "sidebar-accent", 4.5],
  ["destructive", "background", 4.5], // error message
  ["primary", "background", 3], // checkbox and radio edge
  ["background", "primary", 3], // switch knob, on
  ["background", "input", 3], // switch knob, off
  ["primary", "secondary", 3], // progress fill against its track
  ...["success", "info", "warning", "error"].flatMap((type) => [
    [`toast-${type}-foreground`, `toast-${type}`, 4.5],
    ["primary-foreground", `toast-${type}-foreground`, 4.5], // the toast's action button
  ]),
  ["ring", "background", 3],
  ["input", "background", 3],
  ["border", "background", 3],
]

// Recorded in spec/tokens/color.md. These are reported, never counted as passing.
const known = {
  "input on background": "OI-01",
  "border on background": "OI-01",
  "background on input": "OI-01",
}

for (const [mode, theme] of Object.entries(themes)) {
  const page = color(theme["--background"], theme)
  for (const [front, back, minimum, fade = 1] of pairs) {
    const surface = over(color(theme[`--${back}`], theme), page)
    const ink = over(color(theme[`--${front}`], theme), surface)
    const faded = (rgb) => over([...rgb, fade], page)
    const result = ratio(faded(ink), faded(surface))
    if (result >= minimum) continue
    const label = `${front} on ${back}`
    const issue = known[label] ?? known[`${mode}: ${label}`]
    const line = `${mode}: ${label} is ${result.toFixed(2)}:1, needs ${minimum}:1`
    if (issue) gaps.push(`${issue}  ${line}`)
    else failures.push(line)
  }
}

if (gaps.length) console.log(`KNOWN GAPS (not passes):\n  ${gaps.join("\n  ")}`)
if (failures.length) {
  console.error(`FAILED:\n  ${failures.join("\n  ")}`)
  process.exit(1)
}
console.log(`Tokens OK: ${Object.keys(figma.Primitives).length} primitives, ${Object.keys(figma.Theme).length} roles, ${Object.keys(themes).length / 2} brand(s).`)

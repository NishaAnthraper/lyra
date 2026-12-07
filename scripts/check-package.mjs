// PKG: the built package has a ready-made stylesheet, so users do not need Tailwind.
import { readFileSync } from "node:fs"

const css = readFileSync("dist/lyra.css", "utf8")
const js = readFileSync("dist/index.js", "utf8")
const needed = ["--primary:", "[data-theme=", ".bg-primary", ".text-primary-foreground", ".bg-destructive", ".border-input", "outline-color:var(--ring)"]
const missing = needed.filter((text) => !css.replaceAll(": ", ":").includes(text))
if (/@(tailwind|apply|theme|source)\b/.test(css)) missing.push("(uncompiled Tailwind left in the CSS)")
if (!js.startsWith('"use client"')) missing.push('"use client" in index.js')

if (missing.length) {
  console.error("Package check failed. Missing:", missing.join(", "))
  process.exit(1)
}
console.log(`Package OK: dist/lyra.css is ${Math.round(css.length / 1024)} KB.`)

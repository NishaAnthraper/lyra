// Saves the output of figma/export-variables.js as figma/variables.json.
// Usage: node figma/import-export.mjs <file containing the JSON the snippet returned>
import { readFileSync, writeFileSync } from "node:fs"

const data = JSON.parse(readFileSync(process.argv[2], "utf8"))
if (!data.Primitives || !data.Theme) throw new Error("Not a Lyra variables export")
writeFileSync("figma/variables.json", JSON.stringify(data, null, 2) + "\n")

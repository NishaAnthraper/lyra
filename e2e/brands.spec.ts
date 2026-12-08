// Real-browser check that a brand restyles the page, in both themes and when nested.
import { expect, test } from "@playwright/test"

type Where = "html" | "nested-theme" | "nested-brand"

// Reads the resolved --primary and font of a probe element, so aliases and fallbacks are all followed.
async function look(page: import("@playwright/test").Page, setup: Where, brand: string | null, theme: string) {
  return page.evaluate(
    ([setup, brand, theme]) => {
      const html = document.documentElement
      for (const key of ["brand", "theme"]) delete html.dataset[key]
      document.querySelector("#probe-root")?.remove()
      const root = document.body.appendChild(document.createElement("div"))
      root.id = "probe-root"
      const leaf = root.appendChild(document.createElement("div"))
      if (setup === "html") {
        if (brand) html.dataset.brand = brand
        html.dataset.theme = theme as string
      } else if (setup === "nested-theme") {
        // brand on the outside, theme inside it
        if (brand) html.dataset.brand = brand
        root.dataset.theme = theme as string
      } else {
        // theme on the outside, brand inside it
        html.dataset.theme = theme as string
        if (brand) root.dataset.brand = brand
      }
      leaf.style.color = "var(--primary)"
      leaf.className = "font-sans" // the class every component uses
      const out = { primary: getComputedStyle(leaf).color, font: getComputedStyle(leaf).fontFamily }
      return out
    },
    [setup, brand, theme] as const,
  )
}

const expected = {
  lyra: { light: "rgb(21, 93, 252)", dark: "rgb(81, 162, 255)" },
  "anthraper-labs": { light: "rgb(19, 19, 158)", dark: "rgb(158, 158, 20)" },
}

for (const setup of ["html", "nested-theme", "nested-brand"] as const) {
  for (const theme of ["light", "dark"] as const) {
    test(`Anthraper Labs primary is right (${setup}, ${theme})`, async ({ page }) => {
      await page.goto("/")
      const result = await look(page, setup, "anthraper-labs", theme)
      expect(result.primary).toBe(expected["anthraper-labs"][theme])
      expect(result.font).toContain("IBM Plex Sans")
    })
    test(`Lyra stays the default without a brand (${setup}, ${theme})`, async ({ page }) => {
      await page.goto("/")
      const result = await look(page, setup, null, theme)
      expect(result.primary).toBe(expected.lyra[theme])
      expect(result.font).toContain("Inter")
    })
  }
}

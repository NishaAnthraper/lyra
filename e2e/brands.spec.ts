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
  "nisha-anthraper": { light: "rgb(17, 17, 17)", dark: "rgb(250, 248, 244)" },
}

for (const setup of ["html", "nested-theme", "nested-brand"] as const) {
  for (const theme of ["light", "dark"] as const) {
    test(`Nisha Anthraper primary is right (${setup}, ${theme})`, async ({ page }) => {
      await page.goto("/")
      const result = await look(page, setup, "nisha-anthraper", theme)
      expect(result.primary).toBe(expected["nisha-anthraper"][theme])
      expect(result.font).toContain("Instrument Sans")
    })
    test(`Lyra stays the default without a brand (${setup}, ${theme})`, async ({ page }) => {
      await page.goto("/")
      const result = await look(page, setup, null, theme)
      expect(result.primary).toBe(expected.lyra[theme])
      expect(result.font).toContain("Inter")
    })
  }
}

// The brand's radius reaches a real component, and a radius of 0 does not go negative in the smaller steps.
test("Button corners follow the brand's radius", async ({ page }) => {
  await page.goto("/")
  const button = page.getByRole("button", { name: "Medium" }).first()
  const radius = () => button.evaluate((el) => getComputedStyle(el).borderTopLeftRadius)
  expect(await radius()).toBe("8px")
  await page.evaluate(() => (document.documentElement.dataset.brand = "nisha-anthraper"))
  // Components animate style changes, so wait for the value to settle instead of reading it mid-way.
  await expect.poll(radius).toBe("0px")
  // The smaller steps are the radius minus a few pixels, so they must stop at 0 rather than go negative.
  const steps = await page.evaluate(() =>
    ["rounded-md", "rounded-sm"].map((name) => {
      const probe = document.body.appendChild(document.createElement("i"))
      probe.className = name
      const value = getComputedStyle(probe).borderTopLeftRadius
      probe.remove()
      return value
    }),
  )
  expect(steps).toEqual(["0px", "0px"])
})

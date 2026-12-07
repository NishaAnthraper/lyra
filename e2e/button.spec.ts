// Real-browser check that the focus ring is actually drawn, in both themes.
import { expect, test } from "@playwright/test"

for (const theme of ["light", "dark"]) {
  test(`Button shows a visible focus ring from the keyboard (${theme})`, async ({ page }) => {
    await page.goto("/")
    await page.evaluate((value) => (document.documentElement.dataset.theme = value), theme)

    // Tab past the theme switch to the first row, then check one button of every variant.
    await page.keyboard.press("Tab")
    for (let i = 0; i < 36; i++) {
      await page.keyboard.press("Tab")
      const ring = await page.evaluate(() => {
        const style = getComputedStyle(document.activeElement!)
        const probe = document.body.appendChild(document.createElement("i"))
        probe.style.color = "var(--ring)"
        const expected = getComputedStyle(probe).color
        probe.remove()
        return { style: style.outlineStyle, width: style.outlineWidth, offset: style.outlineOffset, color: style.outlineColor, expected }
      })
      expect(ring).toMatchObject({ style: "solid", width: "2px", offset: "2px", color: ring.expected })
    }
  })
}

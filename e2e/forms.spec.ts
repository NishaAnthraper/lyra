import { expect, test } from "@playwright/test"

for (const theme of ["light", "dark"]) {
  test(`form controls show a focus ring from the keyboard (${theme})`, async ({ page }) => {
    await page.goto("/")
    await page.evaluate((value) => (document.documentElement.dataset.theme = value), theme)
    // Start on the first field, then walk through every control with Tab.
    await page.getByRole("textbox", { name: "Email" }).focus()
    const seen = new Set<string>()
    for (let i = 0; i < 20; i++) {
      const state = await page.evaluate(() => {
        const element = document.activeElement as HTMLElement
        if (!element.closest("#forms")) return null
        const style = getComputedStyle(element)
        return { slot: element.dataset.slot ?? element.tagName, outline: `${style.outlineStyle} ${style.outlineWidth}` }
      })
      if (!state) break
      expect(state.outline, state.slot).toBe("solid 2px")
      seen.add(state.slot)
      await page.keyboard.press("Tab")
    }
    expect([...seen]).toEqual(expect.arrayContaining(["input", "textarea", "checkbox", "radio", "switch"]))
  })
}

test("checkbox and radio have a press area of at least 24px", async ({ page }) => {
  await page.goto("/")
  for (const control of [page.getByRole("checkbox", { name: "Accept terms" }), page.getByRole("radio", { name: "Pro" })]) {
    await control.scrollIntoViewIfNeeded()
    const hits = await control.evaluate((element) => {
      const box = element.getBoundingClientRect()
      const [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
      return [[-11, 0], [11, 0], [0, -11], [0, 11]].every(([dx, dy]) =>
        element.contains(document.elementFromPoint(x + dx, y + dy)),
      )
    })
    expect(hits).toBe(true)
  }
})

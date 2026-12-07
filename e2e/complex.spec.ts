import { expect, test } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

test("Select is named by its label and works from the keyboard", async ({ page }) => {
  const select = page.getByRole("combobox", { name: "Fruit" })
  await select.press("Enter")
  await expect(page.getByRole("option", { name: "Apple" })).toBeVisible()
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(select).toHaveText(/Banana/)
})

test("Combobox searches and returns focus to its button", async ({ page }) => {
  const button = page.getByRole("button", { name: /Favourite/ }).or(page.getByRole("combobox", { name: /Favourite/ }))
  await button.press("Enter")
  await page.getByRole("combobox", { name: "Search fruits" }).fill("gra")
  await expect(page.getByRole("option", { name: "Grape" })).toBeVisible()
  await expect(page.getByRole("option", { name: "Apple" })).toBeHidden()
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(button).toHaveText(/Grape/)
  await expect(button).toBeFocused()
})

test("Command filters as you type", async ({ page }) => {
  await page.getByRole("combobox", { name: "Search commands" }).fill("open")
  await expect(page.getByRole("option", { name: "Open file" })).toBeVisible()
  await expect(page.getByRole("option", { name: /New file/ })).toBeHidden()
})

test("Date Picker opens a calendar and takes a date from the keyboard", async ({ page }) => {
  const button = page.getByRole("button", { name: /Due date/ })
  await expect(button).toHaveText("Mar 13, 2026")
  await button.press("Enter")
  await expect(page.getByRole("dialog", { name: "Due date" })).toBeVisible()
  await page.keyboard.press("ArrowRight")
  await page.keyboard.press("Enter")
  await expect(button).toHaveText("Mar 14, 2026")
  await expect(button).toBeFocused()
})

test("Slider, Toggle, Input OTP and Carousel respond", async ({ page }) => {
  const volume = page.getByRole("slider", { name: "Volume" })
  await volume.press("ArrowRight")
  await expect(volume).toHaveValue("51")
  const italic = page.getByRole("button", { name: "Italic" })
  await italic.press("Space")
  await expect(italic).toHaveAttribute("aria-pressed", "true")
  const code = page.getByRole("textbox", { name: "Verification code" })
  await code.pressSequentially("123456")
  await expect(code).toHaveValue("123456")
  const next = page.getByRole("button", { name: "Next slide" })
  await next.press("Enter")
  await expect(next).toHaveAttribute("data-disabled", "")
})

test("Toast appears with its action", async ({ page }) => {
  await page.getByRole("button", { name: "Show toast" }).click()
  await expect(page.getByRole("button", { name: "Undo" })).toBeInViewport()
})

test("Calendar lays a week out in one row", async ({ page }) => {
  const calendar = page.locator('[data-slot="calendar"]').first()
  const first = await calendar.getByRole("gridcell", { name: "Sunday, March 1, 2026" }).boundingBox()
  const last = await calendar.getByRole("gridcell", { name: "Saturday, March 7, 2026" }).boundingBox()
  expect(last!.y).toBe(first!.y)
})

test("Combobox leaves focus alone when you click elsewhere", async ({ page }) => {
  await page.getByRole("button", { name: /Favourite/ }).or(page.getByRole("combobox", { name: /Favourite/ })).click()
  const search = page.getByRole("combobox", { name: "Search commands" })
  await search.click()
  await expect(page.getByRole("combobox", { name: "Search fruits" })).toBeHidden()
  await expect(search).toBeFocused()
})

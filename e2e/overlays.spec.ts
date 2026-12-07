import { expect, test } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

test("Dialog takes focus, closes on Escape and gives focus back", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "Open dialog" })
  await trigger.press("Enter")
  const dialog = page.getByRole("dialog", { name: "Dialog Title" })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("Alert Dialog ignores a press outside", async ({ page }) => {
  await page.getByRole("button", { name: "Open alert" }).click()
  const dialog = page.getByRole("alertdialog", { name: "Delete this project?" })
  await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused()
  await page.mouse.click(5, 5)
  await expect(dialog).toBeVisible()
})

for (const [button, name] of [["Open sheet", "Sheet Title"], ["Open drawer", "Drawer Title"], ["Open popover", "Popover Title"]]) {
  test(`${name} opens inside the window and closes on Escape`, async ({ page }) => {
    await page.getByRole("button", { name: button }).click()
    const panel = page.getByRole("dialog", { name })
    await expect(panel).toBeInViewport({ ratio: 1 })
    await page.keyboard.press("Escape")
    await expect(panel).toBeHidden()
  })
}

test("Tooltip shows on keyboard focus", async ({ page }) => {
  await page.getByRole("button", { name: "Hover for tooltip" }).focus()
  await page.keyboard.press("Shift+Tab")
  await page.keyboard.press("Tab")
  await expect(page.getByRole("tooltip")).toBeVisible()
})

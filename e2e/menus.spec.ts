import { expect, test } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

test("Dropdown Menu works from the keyboard and rings the current item", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "Open menu" })
  await trigger.press("Enter")
  const first = page.getByRole("menuitem", { name: /Profile/ })
  await expect(first).toBeFocused()
  await expect(first).toHaveCSS("outline-style", "solid")
  await expect(page.getByRole("menu")).toBeInViewport({ ratio: 1 })
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()
})

// Browsers turn Shift+F10 (Windows, Linux) into a "contextmenu" event. Test machines may not,
// so send that event to the focused area directly.
test("Context menu opens on the focused area and takes focus", async ({ page }) => {
  const area = page.getByText("Right-click here")
  await area.focus()
  await expect(area).toBeFocused()
  await area.dispatchEvent("contextmenu")
  await expect(page.getByRole("menu", { name: "Page actions" })).toBeVisible()
  await page.keyboard.press("Home")
  await expect(page.getByRole("menuitem", { name: "Back" })).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await expect(page.getByRole("menuitem", { name: "Reload" })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(area).toBeFocused()
})

test("Menubar moves between menus with the arrow keys", async ({ page }) => {
  await page.getByRole("menuitem", { name: "File" }).press("Enter")
  await page.keyboard.press("ArrowRight")
  await expect(page.getByRole("menuitem", { name: /Undo/ })).toBeVisible()
})

test("Tabs, Accordion and Pagination respond to the keyboard", async ({ page }) => {
  await page.getByRole("tab", { name: "Account" }).focus()
  await page.keyboard.press("ArrowRight")
  await expect(page.getByRole("tabpanel")).toHaveText("Password settings")
  await page.getByRole("button", { name: "Where are they found?" }).press("Enter")
  await expect(page.getByText("All over your device and within apps.")).toBeVisible()
  const nav = page.getByRole("navigation", { name: "Pagination" })
  await nav.getByRole("button", { name: "Next" }).press("Enter")
  await expect(nav.locator('[aria-current="page"]')).toHaveText("2")
})

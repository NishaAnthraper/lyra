import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"
import { Checkbox, Input, Label, Radio, RadioGroup, Switch, Textarea } from "../src"

afterEach(cleanup)

// jsdom, the simulated browser, lacks this animation method that UI SDK calls.
Element.prototype.getAnimations ??= () => []

// The text that screen readers read after the name.
const description = (element: Element) =>
  (element.getAttribute("aria-describedby") ?? "")
    .split(" ")
    .map((id) => document.getElementById(id)?.textContent)
    .join(" ")

describe("form components", () => {
  it("names Input and Textarea and reads their help text", () => {
    render(
      <>
        <Input label="Email" helpText="Work address" />
        <Textarea label="Notes" helpText="Optional" />
      </>,
    )
    expect(description(screen.getByRole("textbox", { name: "Email" }))).toContain("Work address")
    expect(description(screen.getByRole("textbox", { name: "Notes" }))).toContain("Optional")
  })

  it("marks a field invalid and reads the error", () => {
    render(<Input label="Email" errorMessage="Enter an email" />)
    const input = screen.getByRole("textbox", { name: "Email" })
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(description(input)).toContain("Enter an email")
  })

  it("works with a separate Label", () => {
    render(
      <>
        <Label htmlFor="city">City</Label>
        <Input id="city" />
      </>,
    )
    expect(screen.getByRole("textbox", { name: "City" })).toBeTruthy()
  })

  it("toggles Checkbox and Switch with the Space key", async () => {
    const user = userEvent.setup()
    const box = vi.fn()
    const toggle = vi.fn()
    render(
      <>
        <Checkbox label="Terms" onCheckedChange={box} />
        <Switch label="Alerts" onCheckedChange={toggle} />
      </>,
    )
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("checkbox", { name: "Terms" }))
    await user.keyboard(" ")
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("switch", { name: "Alerts" }))
    await user.keyboard(" ")
    expect(box).toHaveBeenCalledWith(true)
    expect(toggle).toHaveBeenCalledWith(true)
  })

  it("moves between radios with arrow keys", async () => {
    const user = userEvent.setup()
    const change = vi.fn()
    render(
      <RadioGroup label="Plan" defaultValue="free" onValueChange={change}>
        <Radio value="free" label="Free" />
        <Radio value="pro" label="Pro" />
      </RadioGroup>,
    )
    expect(screen.getByRole("radiogroup", { name: "Plan" })).toBeTruthy()
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("radio", { name: "Free" }))
    await user.keyboard("{ArrowDown}")
    expect(change.mock.calls[0][0]).toBe("pro")
  })

  it("skips disabled controls", async () => {
    const user = userEvent.setup()
    render(
      <>
        <Input label="Email" disabled />
        <Checkbox label="Terms" disabled />
        <Switch label="Alerts" disabled />
      </>,
    )
    await user.tab()
    expect(document.activeElement).toBe(document.body)
  })
})

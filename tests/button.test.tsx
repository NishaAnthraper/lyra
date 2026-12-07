import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createRef } from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { Button } from "../src/components/button"

afterEach(cleanup)

describe("Button", () => {
  it("is reached with Tab and pressed with Enter and Space", async () => {
    const user = userEvent.setup()
    const press = vi.fn()
    render(<Button onClick={press}>Save</Button>)

    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Save" }))
    await user.keyboard("{Enter}")
    await user.keyboard(" ")
    expect(press).toHaveBeenCalledTimes(2)
  })

  it("asks for a visible focus ring", () => {
    render(<Button>Save</Button>)
    const classes = screen.getByRole("button").className
    expect(classes).toContain("focus-visible:outline-2")
    expect(classes).toContain("focus-visible:outline-ring")
  })

  it("cannot be focused or pressed when disabled", async () => {
    const user = userEvent.setup()
    const press = vi.fn()
    render(
      <Button disabled onClick={press}>
        Save
      </Button>,
    )
    await user.tab()
    expect(document.activeElement).toBe(document.body)
    await user.click(screen.getByRole("button"))
    expect(press).not.toHaveBeenCalled()
  })

  it("keeps its name with icons, which screen readers skip", () => {
    render(
      <>
        <Button leftIcon={<svg />} rightIcon={<svg />}>
          Next
        </Button>
        <Button size="icon" aria-label="Add item">
          <svg />
        </Button>
      </>,
    )
    expect(screen.getByRole("button", { name: "Next" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Add item" })).toBeTruthy()
  })

  it("passes ref, className and other props to the button", () => {
    const ref = createRef<HTMLButtonElement>()
    render(
      <Button ref={ref} className="extra" data-testid="b">
        Save
      </Button>,
    )
    expect(ref.current).toBe(screen.getByTestId("b"))
    expect(ref.current?.className).toContain("extra")
    expect(ref.current?.type).toBe("button")
  })
})

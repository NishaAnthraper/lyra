import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"
import { Alert, Avatar, Badge, Card, CardTitle, Progress, Separator } from "../src"

afterEach(cleanup)

describe("display components", () => {
  it("only announces an Alert when asked", () => {
    render(<Alert title="Saved">All good.</Alert>)
    expect(screen.queryByRole("alert")).toBeNull()
    cleanup()
    render(<Alert announce title="Failed" />)
    expect(screen.getByRole("alert").textContent).toContain("Failed")
  })

  it("gives Progress a name and a value", () => {
    render(<Progress aria-label="Upload" value={40} />)
    expect(screen.getByRole("progressbar", { name: "Upload" }).getAttribute("aria-valuenow")).toBe("40")
  })

  it("reads the Avatar's name, not its initials", () => {
    render(<Avatar name="Priya Joshi" initials="PJ" />)
    expect(screen.getByText("Priya Joshi")).toBeTruthy()
    expect(screen.getByText("PJ").getAttribute("aria-hidden")).toBe("true")
  })

  it("uses a heading for CardTitle and keeps Badge unfocusable", () => {
    render(
      <Card>
        <CardTitle level={2}>Plan</CardTitle>
        <Badge>New</Badge>
        <Separator />
      </Card>,
    )
    expect(screen.getByRole("heading", { level: 2, name: "Plan" })).toBeTruthy()
    expect(screen.getByText("New").getAttribute("tabindex")).toBeNull()
    expect(screen.getByRole("separator")).toBeTruthy()
  })
})

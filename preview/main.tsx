import { useState } from "react"
import { createRoot } from "react-dom/client"
import { Button, type ButtonProps } from "../src/components/button"
import { Complex } from "./complex"
import { Display } from "./display"
import { Forms } from "./forms"
import { Menus } from "./menus"
import { Overlays } from "./overlays"
import "./preview.css"

const variants = ["default", "secondary", "destructive", "outline", "ghost", "link"] as const

const Plus = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M5 12h14M12 5v14" />
  </svg>
)

function Row({ variant }: { variant: NonNullable<ButtonProps["variant"]> }) {
  return (
    <section className="flex flex-wrap items-center gap-4">
      <h2 className="m-0 w-28 text-sm font-medium text-muted-foreground">{variant}</h2>
      <Button variant={variant} size="sm">Small</Button>
      <Button variant={variant}>Medium</Button>
      <Button variant={variant} size="lg">Large</Button>
      <Button variant={variant} size="icon" aria-label="Add item"><Plus /></Button>
      <Button variant={variant} leftIcon={<Plus />}>Left icon</Button>
      <Button variant={variant} rightIcon={<Plus />}>Right icon</Button>
      <Button variant={variant} disabled>Disabled</Button>
    </section>
  )
}

function Preview() {
  const [theme, setTheme] = useState("light")
  const [brand, setBrand] = useState("lyra")
  const toggle = () => {
    const next = theme === "light" ? "dark" : "light"
    document.documentElement.dataset.theme = next
    setTheme(next)
  }
  // Lyra is the default brand, so it has no data-brand attribute.
  const switchBrand = () => {
    const next = brand === "lyra" ? "nisha-anthraper" : "lyra"
    if (next === "lyra") delete document.documentElement.dataset.brand
    else document.documentElement.dataset.brand = next
    setBrand(next)
  }

  return (
    <main className="flex flex-col gap-6 p-8">
      <div className="flex gap-2">
        <Button variant="outline" onClick={toggle}>
          Switch to {theme === "light" ? "Dark" : "Light"}
        </Button>
        <Button variant="outline" onClick={switchBrand}>
          Switch to {brand === "lyra" ? "Nisha Anthraper" : "Lyra"}
        </Button>
      </div>
      {variants.map((variant) => <Row key={variant} variant={variant} />)}
      <Forms />
      <Display />
      <Overlays />
      <Menus />
      <Complex />
    </main>
  )
}

createRoot(document.getElementById("root")!).render(<Preview />)

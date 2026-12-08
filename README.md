# Lyra

An open-source React design system, with Light and Dark themes, built to match its [Figma file](https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra).

> **Early days.** Lyra is not on npm yet, so for now you install it from this repository.

## Install

You need React 19 or newer. First, make the package:

```bash
git clone https://github.com/NishaAnthraper/lyra.git
cd lyra
npm install
npm run build
npm pack --pack-destination ..
```

Then, from your app's folder, install the file you just made (adjust the path to where it is):

```bash
npm install ../lyra-kit-0.0.0.tgz
```

## Add the styles

Import the stylesheet once, where your app starts:

```tsx
import "lyra-kit/styles.css"
```

You do not need Tailwind. Lyra does not reset or restyle your page, so give the page its colors and font in your own CSS:

```css
body {
  margin: 0;
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-family-sans), system-ui, sans-serif;
}
```

Lyra is designed with [Inter](https://rsms.me/inter/) but does not include it. Add Inter to your app, or the system font is used.

## Use a component

```tsx
import { Button, Input } from "lyra-kit"

export function SignUp() {
  return (
    <form>
      <Input label="Email" type="email" helpText="We only use it to sign you in." />
      <Button type="submit">Sign up</Button>
    </form>
  )
}
```

In Figma, select a component in Dev Mode to see its code.

## Dark theme

Light is the default. Set `data-theme="dark"` on the page to switch:

```html
<html data-theme="dark">
```

Lyra does not follow the device's setting by itself. To do that, add this where your app starts:

```ts
const dark = window.matchMedia("(prefers-color-scheme: dark)")
const apply = () => (document.documentElement.dataset.theme = dark.matches ? "dark" : "light")
dark.addEventListener("change", apply)
apply()
```

## Brands

Lyra is the default brand. Other brands change colors, the font and the corner radius, and nothing else. Set `data-brand` next to `data-theme`:

```html
<html data-brand="nisha-anthraper" data-theme="dark">
```

Leave `data-brand` off for Lyra. Load a brand's font in your app. How brands are defined, and how to add one, is in [`spec/brands.md`](spec/brands.md).

## Components

| Group | Components |
|---|---|
| Forms | Button, Checkbox, Combobox, Date Picker, Input, Input OTP, Label, Radio Group, Select, Slider, Switch, Textarea, Toggle |
| Display | Alert, Avatar, Badge, Calendar, Card, Carousel, Progress, Scroll Area, Separator, Table |
| Overlays | Alert Dialog, Dialog, Drawer, Hover Card, Popover, Sheet, Toaster, Tooltip |
| Navigation and menus | Accordion, Breadcrumb, Command, Context Menu, Dropdown Menu, Menubar, Pagination, Tabs |

Each one has a short description of its options and behavior in [`spec/components`](spec/components).

Behavior, such as keyboard and screen reader support, comes from [UI SDK](https://www.npmjs.com/package/@ui-sdk/react), which is still in beta.

## Accessibility

Lyra aims for WCAG 2.2 AA. A few faint edges and highlights are known to fall short and are kept for now to match the design; they are listed as `OI` notes in [`spec/tokens/color.md`](spec/tokens/color.md).

## Work on Lyra

```bash
npm run dev                      # see every component in the browser
npx playwright install chromium  # once, before the first check
npm run check                    # run all the checks
```

The [`spec`](spec) folder is the source of truth: principles, rules, decisions and tokens. Code follows it.

## License

[MIT](LICENSE) © 2026 Nisha Anthraper

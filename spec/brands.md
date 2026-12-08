# Brands

Lyra can look like more than one brand. A brand changes colors, the fonts and the corner radius. Everything else is shared, so a component behaves and is built the same in every brand.

Lyra is the default brand. Other brands are added on top of it.

A brand is read from a real source (a live site, a brand guide), never from memory. Each brand below says where its values came from.

## What a brand may change
| Part | Brand can change it? | Where it lives |
|---|---|---|
| Color roles (27, listed below) | Yes, in Light and Dark | Figma `Brand` collection, `brand/light/<role>` and `brand/dark/<role>` |
| Font families (sans for UI, serif for display) | Yes | `brand/font/sans`, `brand/font/serif` |
| Corner radius | Yes | `brand/radius` |
| Spacing, type sizes, weights, line heights | No, shared | Primitives |
| Shadows, overlay, toast colors, chart colors | No, shared | Theme |
| Component structure, behavior, props | No, shared | `spec/components` |

The 27 color roles a brand owns: `background`, `foreground`, `card`, `card-foreground`, `popover`, `popover-foreground`, `muted`, `muted-foreground`, `border`, `input`, `primary`, `primary-foreground`, `primary-hover`, `secondary`, `secondary-foreground`, `accent`, `accent-foreground`, `destructive`, `destructive-foreground`, `destructive-hover`, `ring`, `sidebar-background`, `sidebar-foreground`, `sidebar-primary`, `sidebar-primary-foreground`, `sidebar-accent`, `sidebar-accent-foreground`.

Other roles follow on their own: `sidebar-border` and `sidebar-ring` point at `border` and `primary`.

## What a brand must meet
- Both Light and Dark are complete. A brand is not accepted with only one.
- Every contrast pair in `spec/tokens/color.md` passes in all four combinations (brand x theme). `npm run check:tokens` tests them and fails the build below 4.5:1 for text or 3:1 for control edges and focus rings.
- The fonts have an open license (see `spec/tokens/type.md`). Lyra does not ship fonts; the app loads them.
- Brand values are literal colors or Primitives. A brand never changes a Primitive, because other brands use it.
- Known gaps (OI-01 and the others in `spec/tokens/color.md`) are reported for every brand, never counted as passes.

## Brands

### Lyra (default)
Figma `Brand` mode `Lyra`. Values are the Lyra tokens in `spec/tokens/color.md`. No `data-brand` attribute.

### Nisha Anthraper
Figma `Brand` mode `Nisha Anthraper`; `data-brand="nisha-anthraper"`.

**Source:** the CSS variables and computed styles of https://www.nishatanthraper.com, read in a browser on 2026-12-08. The site has one theme (light), so:
- **Light** is the site's own values, unchanged. They already pass AA.
- **Dark is derived**, not taken from the site. It keeps the site's ink and paper and its red, and is checked like everything else. Treat it as a proposal until the brand owner confirms it.

| Role | Light (from the site) | Dark (derived) |
|---|---|---|
| `background` | `#faf8f4` (`--paper`) | `#111111` |
| `foreground` | `#111111` (`--ink`) | `#faf8f4` |
| `card`, `popover` | `#ffffff` (`--white`) | `#1b1b1b` |
| `muted`, `secondary`, `accent` | `#efebe4` (`--slot`) | `#262626` |
| `muted-foreground` | `#696969` (`--muted`) | `#a8a8a8` |
| `border`, `input` | `#e2ded6` (`--line`) | `#333333` |
| `primary` | `#ca0606` (`--star`) | `#ff5c5c` |
| `primary-foreground` | `#faf8f4` | `#111111` |
| `primary-hover` | `#a30505` | `#ff7a7a` |
| `destructive` | `#82181a` | `#ffa3a3` |
| `destructive-foreground` | `#ffffff` | `#111111` |
| `destructive-hover` | `#5f1214` | `#ffbcbc` |
| `ring` | `#111111` | `#faf8f4` |
| Sidebar | `#efebe4` surface, `#3d3d3d` text, `#ca0606` primary | `#1b1b1b` surface, `#d4d0c8` text, `#ff5c5c` primary |
| Sans (UI) | Instrument Sans | Instrument Sans |
| Serif (display) | EB Garamond | EB Garamond |
| Radius | `radius/none` (0px) | `radius/none` (0px) |

Choices made where the site does not decide (D-30):
- **`primary` is the site's red.** The red is the brand's accent, so it fills the main action (Button, Switch on, Checkbox on, Badge, sidebar primary). The site itself keeps red to the logo and a few panels and sets links in ink, so this is a choice for Lyra's filled components, made at the brand owner's request.
- **`destructive` is a deeper red (`#82181a`, light) or a light pink-red (`#ffa3a3`, dark), so it does not read as `primary`.** The two reds are still close in hue. Destructive actions must keep their words and icons (for example "Delete"), never rely on color alone. Red on destructive vs primary is 1.69:1 in light mode.
- **`ring` is ink (light) or paper (dark)**, because a red focus ring on a red button would disappear.
- **The site has no filled buttons, switches or inputs**, so those are Lyra's shapes in the brand's colors, not copies of anything on the site.
- **Square corners.** The site uses 0px radius. Lyra's corners follow `radius`, so rectangles go square. Shapes that are round by design (Switch, Badge, Avatar) stay round.
- **Display type.** The site sets headings in EB Garamond. Lyra's components use only the sans font, so the serif is available as `--font-family-serif` for the app to use on headings.
- Pale edges (`border`, `input`) follow the site's `--line`, so OI-01 applies to this brand (1.26:1 light, 1.49:1 dark).

## Using a brand
Set `data-brand` next to `data-theme`, usually on `<html>`:

```html
<html data-brand="nisha-anthraper" data-theme="dark">
```

Lyra is the default, so leave `data-brand` off. A brand can also sit inside a theme, or a theme inside a brand, to style one part of a page. Load the brand's fonts in your app; Lyra falls back to the system font until then.

## Adding a brand
1. In the Lyra Figma file, add a mode to the `Brand` collection and fill every `brand/...` variable for it, in Light and Dark. If a font is new, add it as a Primitive (`font/family/<name>`) and point `brand/font/sans` or `brand/font/serif` at it.
2. Run `figma/export-variables.js` in the file, save the result with `node figma/import-export.mjs`, then `npm run tokens`.
3. `npm run check`. Fix any pair below its minimum by changing the brand, not the rule.
4. Add the brand's table to this file, with every place it departs from the brand's own guide and why.
5. Add its expected primary colors to `e2e/brands.spec.ts`.

## Test
TOK-BRAND: for every extra brand, the harness merges its overrides over the default themes and checks every contrast pair in Light and Dark. `e2e/brands.spec.ts` checks, in a real browser, that the brand reaches the page, with brand and theme on the same element, a theme inside a brand, and a brand inside a theme.

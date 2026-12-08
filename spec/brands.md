# Brands

Lyra can look like more than one brand. A brand changes colors, the font and the corner radius. Everything else is shared, so a component behaves and is built the same in every brand.

Lyra is the default brand. Other brands are added on top of it.

## What a brand may change
| Part | Brand can change it? | Where it lives |
|---|---|---|
| Color roles (27, listed below) | Yes, in Light and Dark | Figma `Brand` collection, `brand/light/<role>` and `brand/dark/<role>` |
| Font family (sans) | Yes | `brand/font/sans` |
| Corner radius | Yes | `brand/radius` |
| Spacing, type sizes, weights, line heights | No, shared | Primitives |
| Shadows, overlay, toast colors, chart colors | No, shared | Theme |
| Component structure, behavior, props | No, shared | `spec/components` |

The 27 color roles a brand owns: `background`, `foreground`, `card`, `card-foreground`, `popover`, `popover-foreground`, `muted`, `muted-foreground`, `border`, `input`, `primary`, `primary-foreground`, `primary-hover`, `secondary`, `secondary-foreground`, `accent`, `accent-foreground`, `destructive`, `destructive-foreground`, `destructive-hover`, `ring`, `sidebar-background`, `sidebar-foreground`, `sidebar-primary`, `sidebar-primary-foreground`, `sidebar-accent`, `sidebar-accent-foreground`.

Other roles follow on their own: `sidebar-border` and `sidebar-ring` point at `border` and `primary`.

## What a brand must meet
- Both Light and Dark are complete. A brand is not accepted with only one.
- Every contrast pair in `spec/tokens/color.md` passes in all four combinations (brand x theme). `npm run check:tokens` tests them and fails the build below 4.5:1 for text or 3:1 for control edges and focus rings.
- The font has an open license (see `spec/tokens/type.md`). Lyra does not ship fonts; the app loads them.
- Brand values are literal colors or Primitives. A brand never changes a Primitive, because other brands use it.
- Known gaps (OI-01 and the others in `spec/tokens/color.md`) are reported for every brand, never counted as passes.

## Brands

### Lyra (default)
Figma `Brand` mode `Lyra`. Values are the Lyra tokens in `spec/tokens/color.md`. No `data-brand` attribute.

### Anthraper Labs
Figma `Brand` mode `Anthraper Labs`; `data-brand="anthraper-labs"`.

| | Light | Dark |
|---|---|---|
| `primary` | `#13139e` (indigo) | `#9e9e14` (yellow-green) |
| `primary-foreground` | `#ffffff` | `#0f0f0f` |
| `background` | `#ffffff` | `#0f0f0f` |
| `foreground` | `#161616` | `#f9f9f9` |
| `card` | `#f9f9f9` | `#1a1a1a` |
| `muted` | `#f5f5f5` | `#232323` |
| `muted-foreground` | `#525252` | `#a2a2a2` |
| `border`, `input` | `#e4e4e4` | `#2a2a2a` |
| `destructive` | `#cb3939` | `#ee4444` |
| Font | IBM Plex Sans | IBM Plex Sans |
| Radius | `radius/lg` (8px) | `radius/lg` (8px) |

Where Lyra's rules changed the brand's own guide (D-30):
- Dark `primary-foreground` is `#0f0f0f`, not white. White on `#9e9e14` is 2.86:1; dark text is 6.71:1.
- Light `destructive` is `#cb3939`, not `#ee4444`. White on `#ee4444` is 3.79:1; on `#cb3939` it is 5.02:1.
- Light `muted-foreground` is `#525252`, not `#737373`. On `muted` the lighter gray is 4.35:1; `#525252` is 7.17:1.
- The Sidebar, `primary-hover` (dark), `destructive-hover` and Dark `destructive-foreground` are not in the brand's own guide. They are derived from it and meet the same contrast checks.
- `border` and `input` use the brand's pale edge, so OI-01 applies to this brand too (1.27:1 light, 1.34:1 dark).

## Using a brand
Set `data-brand` next to `data-theme`, usually on `<html>`:

```html
<html data-brand="anthraper-labs" data-theme="dark">
```

Lyra is the default, so leave `data-brand` off. A brand can also sit inside a theme, or a theme inside a brand, to style one part of a page. Load the brand's font in your app; Lyra falls back to the system font until then.

## Adding a brand
1. In the Lyra Figma file, add a mode to the `Brand` collection and fill every `brand/...` variable for it, in Light and Dark. If the font is new, add it as a Primitive (`font/family/<name>`) and point `brand/font/sans` at it.
2. Run `figma/export-variables.js` in the file, save the result with `node figma/import-export.mjs`, then `npm run tokens`.
3. `npm run check`. Fix any pair below its minimum by changing the brand, not the rule.
4. Add the brand's table to this file, with every place it departs from the brand's own guide and why.
5. Add its expected primary colors to `e2e/brands.spec.ts`.

## Test
TOK-BRAND: for every extra brand, the harness merges its overrides over the default themes and checks every contrast pair in Light and Dark. `e2e/brands.spec.ts` checks, in a real browser, that the brand reaches the page, with brand and theme on the same element, a theme inside a brand, and a brand inside a theme.

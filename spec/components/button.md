# Button

Source: Figma component set `Button` (node `612:5294`, page Components). Behavior: `@ui-sdk/react/button`.

## Props
| Prop | Values | Default | Figma |
|---|---|---|---|
| `variant` | `default`, `secondary`, `destructive`, `outline`, `ghost`, `link` | `default` | `Variant` |
| `size` | `sm`, `md`, `lg`, `icon` | `md` | `Size` (`default` is `md`) |
| `disabled` | boolean | `false` | `State=disabled` |
| `leftIcon` | an icon | none | `Show Left Icon` + `Left Icon` |
| `rightIcon` | an icon | none | `Show Right Icon` + `Right Icon` |
| `children` | the label, or the icon when `size="icon"` | | `Label` |
| `className`, `ref`, other button props | passed to the `<button>` | | |

From UI SDK, unchanged: `type` (default `button`), `onClick` (returning a Promise makes the button pending), `focusableWhenDisabled`, `pendingAnnouncement`, `render`.

`size="icon"` must have `aria-label` or `aria-labelledby`; the type check enforces it.

In right-to-left languages the row mirrors, so `leftIcon` sits at the start of the label (on the right).

## States
| State | Look |
|---|---|
| Hover, `default` and `destructive` | fill becomes `primary-hover` / `destructive-hover` |
| Hover, `secondary` | whole button at 80% |
| Hover, `outline` and `ghost` | `accent` fill, `accent-foreground` text |
| Hover, `link` | no change (as in Figma) |
| Keyboard focus | 2px `ring` outline, 2px gap (D-08; not drawn in Figma) |
| Disabled | 50%, no hover, not focusable |
| Pending | wait cursor, stays focusable, ignores presses |

## Measurements
| Size | Height | Side padding |
|---|---|---|
| `sm` | spacing 8 | spacing 3 |
| `md` | spacing 9 | spacing 4 |
| `lg` | spacing 10 | spacing 6 |
| `icon` | spacing 10 square | none |

All sizes: gap spacing 1.5, corner `radius`, text sm (14) medium with leading 5, font sans. Icons spacing 5 (20px).

## Tokens used
| Variant | Fill | Text | Edge |
|---|---|---|---|
| `default` | `primary` | `primary-foreground` | |
| `secondary` | `secondary` | `secondary-foreground` | |
| `destructive` | `destructive` | `destructive-foreground` | |
| `outline` | `background` | `accent-foreground` | `input`, with `shadow-xs` |
| `ghost` | none | `foreground` | |
| `link` | none | `primary` | |

## Accessibility
- A native `<button>`: Tab reaches it, Enter and Space press it.
- Name comes from the label; icon-only buttons need `aria-label`. Icons are hidden from screen readers.
- Smallest height is 32px, above the 24px minimum (R-12).
- No motion (R-09).
- `pendingAnnouncement` defaults to "Loading" in UI SDK. Pass your own text for other languages (R-14).

## Known gaps and open questions
- **OI-01** (known gap, not a pass): the `outline` edge uses `input`, about 1.2:1 light and 1.4:1 dark, below 3:1.
- Figma draws no keyboard focus state, and still shows the 90% hover fade. Update Figma to match D-07 and D-08.
- Figma's hidden icon layers are mostly 24px while every visible icon is 20px. Code uses 20.

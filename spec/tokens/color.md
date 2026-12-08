# Color tokens

Source of truth for names and values: the Lyra Figma file (`Primitives` and `Theme` collections). Names follow shadcn/ui so developers and AI tools already know them.

## How names map
| Where | Form | Example |
|---|---|---|
| Figma Theme variable | `muted-foreground` | one variable, Light and Dark modes |
| CSS variable | `--muted-foreground` | set on `:root` (light) and `[data-theme="dark"]` |
| Tailwind class | `text-muted-foreground` | via `@theme inline { --color-muted-foreground: var(--muted-foreground) }` |
| Figma Primitive | `color/slate/950` | code: `--color-slate-950` (Tailwind's own scale) |

## Roles (Theme collection)
Each role points at a Primitive. Light / Dark:

| Role | Light | Dark | Use |
|---|---|---|---|
| background | white | slate-950 | Page |
| foreground | slate-950 | slate-50 | Main text |
| card, popover | white | slate-950 | Raised surfaces |
| card-foreground, popover-foreground | slate-950 | slate-50 | Text on them |
| muted | slate-100 | slate-800 | Quiet fills |
| muted-foreground | slate-600 | slate-400 | Secondary text |
| border | slate-200 | slate-800 | Dividers, card edges |
| input | slate-200 | slate-800 | Input borders (see open issue) |
| primary | blue-600 | blue-400 | Main actions |
| primary-foreground | slate-50 | slate-950 | Text on primary |
| secondary, accent | slate-100 | slate-800 | Secondary fills, hover |
| secondary-foreground, accent-foreground | slate-900 | slate-50 | Text on them |
| destructive | red-600 | red-400 | Errors, delete |
| destructive-foreground | slate-50 | slate-950 | Text on destructive |
| ring | slate-950 | slate-300 | Keyboard focus |
| primary-hover | blue-700 | blue-400 at 90% | Hover on primary (D-07) |
| overlay | black at 50% | black at 50% | Page behind Dialog, Alert Dialog, Sheet, Drawer (D-20) |
| toast-success (+ border, foreground) | emerald-50, 200, 700 | emerald-950, 800, 300 | Colored toasts (D-24) |
| toast-info (+ border, foreground) | blue-50, 200, 700 | blue-950, 800, 300 | Colored toasts (D-24) |
| toast-warning (+ border, foreground) | amber-50, 200, 700 | amber-950, 800, 300 | Colored toasts (D-24) |
| toast-error (+ border, foreground) | red-50, 200, 700 | red-950, 800, 300 | Colored toasts (D-24) |
| destructive-hover | red-700 | red-400 at 90% | Hover on destructive (D-07) |
| chart-1 to chart-5 | fixed | fixed | Data colors |
| sidebar-* (8 roles) | see Figma | see Figma | Sidebar surfaces |

## Measured contrast
Text pairs pass 4.5:1 in both themes (foreground 20.2 / 19.3, muted-foreground 7.58 / 7.66, primary-foreground 5.01 / 7.64, destructive-foreground 4.56 / 6.98).

## Known gap (OI-01)
`input` and `border` are about 1.2:1 (light) and 1.4:1 (dark) against background. WCAG 2.2 AA (1.4.11) asks 3:1 for the edge of a control, so inputs do not meet it.

Decision (maintainer, 2026-12-07): keep the pale border for now. Documented as a known gap, not a pass. To fix later: point `input` at slate-500 in both themes (4.76:1 light, 4.24:1 dark). One change updates every control.

OI-01 also covers the Switch (decided 2026-12-07): the off track (`input` on `background`) and the knob against it (`background` on `input`) are below 3:1 in both themes.

## Rebranding
See `spec/brands.md`. A brand is a mode of the Figma `Brand` collection; the 27 color roles it owns are listed there. Components do not change.

## Test
TOK-COLOR: the harness recomputes every pair above from the resolved values and fails the build below 4.5:1 (text) or 3:1 (control edges, focus ring).

OI-04 (known gap, kept on 2026-12-07): the selected tab, the current page number and a pressed Toggle are marked by a box or edge at about 1.2:1, below 3:1. Screen readers are still told which is current.

OI-05 (known gap, as drawn): the scrollbar thumb is about 1.2:1, and Calendar days from the next or previous month are at 30%, though they can be picked.

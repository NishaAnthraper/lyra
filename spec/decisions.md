# Decisions

| ID | Decision | Why |
|---|---|---|
| D-01 | Ship precompiled CSS in the npm package | Tailwind does not scan node_modules by default, so users would get unstyled components. Verified by test. |
| D-02 | Tokens are plain CSS variables, exposed to Tailwind with `@theme inline` | Lets themes switch at runtime. Verified by test. |
| D-03 | Light on `:root`, dark under `[data-theme="dark"]` | One mechanism; supports nested themes. |
| D-04 | React 19 or newer | UI SDK requires it. |
| D-05 | Behaviors from UI SDK, visuals from Lyra | No duplicated accessibility logic. |
| D-06 | UI SDK is a beta; pin its version | Avoid surprise breaking changes. |
| D-07 | Light-mode hover on primary and destructive darkens one shade instead of fading | Figma's 90% fade drops label text to 4.28:1 and 4.34:1, below WCAG AA. |
| D-08 | Keyboard focus is a 2px `ring` outline with a 2px gap | Visible on every variant, including primary. |
| D-09 | The outline Button edge uses `input`, though Figma shows `border` | R-08: fixing OI-01 later will then reach it. |
| D-10 | Figma links to code with Code Connect | Developers see real Lyra code in Dev Mode. |
| D-11 | The stylesheet has no global reset | Importing Lyra must not restyle the rest of someone's page. |
| D-12 | Form fields take `label`, `helpText` and `errorMessage` props | One component covers Figma's bare and Group versions, and screen readers get the connections automatically. |
| D-13 | Checkbox and Radio edges use `primary` | As drawn in Figma; visible, unlike the pale `input`. |
| D-14 | Fields have an error state: `destructive` message and edge | Real forms need it. Added to Figma on 2026-12-07. |
| D-15 | Light `muted-foreground` moved from slate-500 to slate-600 | slate-500 on `muted` was 4.35:1, below WCAG AA. Closes OI-03. |
| D-16 | MIT license | Anyone may use and adapt Lyra, keeping the notice. |
| D-17 | Badge has no hover | It is a label; Figma's 80% fade also fails contrast. |
| D-18 | Card is built from parts | Flexible, and familiar from shadcn. |
| D-19 | Alerts are silent unless `announce` is set | Interrupting for text already on the page is disruptive. |
| D-20 | Pages behind overlays dim with `overlay`, black at 50% | Separates the window while the page stays recognizable. Added to Figma. |
| D-21 | Sheet opens from any side, `end` by default | Follows reading direction. |
| D-22 | Overlays fade over 200ms; Sheet and Drawer slide | Subtle, and off with reduced motion. |
| D-23 | The current menu item is tinted `accent`, plus an inside `ring` outline for keyboard users | The tint alone is too faint to find your place. |
| D-24 | Colored toasts use 700 text on 50 (Light) and 300 on 950 (Dark), as `toast-*` roles | The drawn 600 shades failed contrast and had no Dark version. Added to Figma. |
| D-25 | Calendar underlines today | A quiet cue that does not look like a selection. |
| D-26 | Date Picker is a button that opens a Calendar | Matches Figma; UI SDK's own date picker is a typed field. |
| D-27 | A brand is a mode of a Figma `Brand` collection; Theme roles point at it | Light and Dark stay one mechanism, and a new brand is a new mode, not a new copy of every role. |
| D-28 | A brand is chosen with `data-brand`, next to `data-theme`; Lyra has no attribute | Same mechanism as themes (D-03). Leaving it off keeps today's behavior. |
| D-29 | A brand may change color roles, the sans and serif fonts and the radius, nothing else | Components then behave and measure the same in every brand. |
| D-30 | A brand is read from a real source and its file says which. Where the source is silent (for example Dark), the values are derived, checked and marked as derived; where its colors fail AA, Lyra's version changes them and says so | Brands must not come from memory, and AA is the floor (P-02). |

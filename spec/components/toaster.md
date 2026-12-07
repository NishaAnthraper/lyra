# Toaster (Figma Sonner)

Figma `Sonner` (`2807:892`). Behavior: `@ui-sdk/react/toast`, not the Sonner library.

## Use
Place `Toaster` once (requires `aria-label`); call `toast()`, `toast.success`, `.info`, `.warning`, `.error` with `description` and `action`.
`richColors` is Figma `Rich Colors=on`.

## Look
spacing 96 wide, `background`, `border` edge, `shadow-lg`. Rich colors use the `toast-*` roles (D-24).

## Behavior
Up to three show at once. Hovering or focusing pauses them. Do not put the only way to do something in a toast, since it goes away.

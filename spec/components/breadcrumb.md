# Breadcrumb

Figma `Breadcrumb Item` (`2674:2237`). Behavior: none needed; plain navigation list.

## Parts
`Breadcrumb` (requires `aria-label`), `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis`.
These are Figma `State=default/page/separator/ellipsis`.

## Look
sm. Links `muted-foreground`, current page `foreground`, gap spacing 2. Separator chevron mirrors in right-to-left.

## Accessibility
The current page has `aria-current="page"`. Separators and the ellipsis are hidden from screen readers.

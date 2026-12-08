# Lyra: instructions for AI agents

Lyra is an open-source React design system. The spec in `spec/` is the source of truth. Code follows the spec, never the other way round.

## Read first
1. `spec/principles.md`
2. `spec/rules.md`
3. `spec/decisions.md`
4. The spec file for the thing you are building (`spec/tokens/*.md` or `spec/components/*.md`)

## Hard rules
- Behaviors come from UI SDK (`@ui-sdk/react/<component>`). Do not hand-write focus, keyboard or ARIA logic that UI SDK already provides.
- Style with Tailwind classes that use token names (`bg-background`, `text-foreground`, `bg-primary`). Never write raw hex values, pixel values or `dark:` classes in components.
- Light and dark come from tokens only. Dark values live under `[data-theme="dark"]`.
- Brands come from tokens only (`spec/brands.md`). Never write a brand name or brand color in a component.
- Prop names follow `spec/rules.md`. Do not invent new ones.
- If the spec is silent or wrong, stop and ask. Do not guess.

## Done means
Every check in `spec/rules.md` passes for the thing you changed.

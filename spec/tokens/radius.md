# Radius tokens

Primitives (px): none 0, xs 2, sm 4, md 6, lg 8, xl 12, 2xl 16, 3xl 24, 4xl 32, full 9999.

Theme role `radius` points at `radius/lg` (8px). Components derive their corners from it, so changing one variable changes every component.

Smaller corners (`rounded-md` on fields, `rounded-sm` on checkboxes) are `radius` minus the Figma step difference, so they follow it too.

Same in light and dark.

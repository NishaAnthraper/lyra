# Date Picker

Figma `Date Picker` (`2819:1826`). Behavior: `@ui-sdk/react/popover` with `Calendar` (D-26).

## Props
Required: `label`, `placeholder`. `mode` (`single` or `range`), `value`, `defaultValue`, `onValueChange`, `min`, `max`, `locale`, `helpText`, `errorMessage`, `name`, `disabled`.

## Behavior
Opens on the chosen day, or today. Closes when the date (or both ends of a range) is chosen, and returns focus to the button.

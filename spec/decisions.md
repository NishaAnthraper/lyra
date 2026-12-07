# Decisions

| ID | Decision | Why |
|---|---|---|
| D-01 | Ship precompiled CSS in the npm package | Tailwind does not scan node_modules by default, so users would get unstyled components. Verified by test. |
| D-02 | Tokens are plain CSS variables, exposed to Tailwind with `@theme inline` | Lets themes switch at runtime. Verified by test. |
| D-03 | Light on `:root`, dark under `[data-theme="dark"]` | One mechanism; supports nested themes. |
| D-04 | React 19 or newer | UI SDK requires it. |
| D-05 | Behaviors from UI SDK, visuals from Lyra | No duplicated accessibility logic. |
| D-06 | UI SDK is a beta; pin its version | Avoid surprise breaking changes. |

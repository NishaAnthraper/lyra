import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vitest/config"

// "npm run dev" serves the preview page. "--mode library" builds the npm package.
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  root: mode === "library" || mode === "test" ? "." : "preview",
  build:
    mode === "library"
      ? {
          lib: {
            entry: { index: "src/index.ts", styles: "src/styles/build.ts" },
            formats: ["es"],
            fileName: (_, name) => `${name}.js`,
            cssFileName: "lyra",
          },
          rollupOptions: {
            external: [/^react($|\/)/, /^react-dom($|\/)/, /^@ui-sdk\//],
            output: { banner: '"use client";' },
          },
        }
      : {},
  test: { environment: "jsdom", include: ["tests/**/*.test.tsx"] },
}))

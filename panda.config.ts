import { content } from "./styles/content";
import { defineConfig } from "@pandacss/dev";
import { sizes } from "./styles/sizes";
import { base } from "./styles/base";
import { controls } from "./styles/controls";
import { overlays } from "./styles/overlays";

const dark = {
  "--iris-primary": "#fff",
  "--iris-border": "var(--iris-primary)",
  "--iris-background": "#000",
  "--iris-secondary": "#a0a0a0",
  "--iris-tertiary": "#6c6c6c",
  "--iris-hint": "#3f3f3f",
  "--iris-accent": "#23cf00",
  "--iris-danger": "#ff3e3e",
};

export default defineConfig({
  preflight: false,
  presets: [],
  include: [],
  layers: {
    reset: "iris.reset",
    base: "iris.base",
    tokens: "iris.tokens",
    recipes: "iris.recipes",
    utilities: "iris.utilities",
  },
  globalCss: {
    ":root": { "--iris-focus": "#0063d9" },
    ":root, [data-iris-theme=light]": {
      "--iris-primary": "#000",
      "--iris-border": "var(--iris-primary)",
      "--iris-background": "#fff",
      "--iris-secondary": "#6e6e6e",
      "--iris-tertiary": "#bfbfbf",
      "--iris-hint": "#e1e1e1",
      "--iris-accent": "#6fdd00",
      "--iris-danger": "#db0000",
      "--iris-font": "system-ui, -apple-system, 'Segoe UI', sans-serif",
    },
    "@media (prefers-color-scheme: dark)": {
      ":root:not([data-iris-theme=light])": dark,
    },
    "[data-iris-theme=dark]": dark,
    ...sizes,
    ...base,
    ...controls,
    ...overlays,
    ...content,
  },
});

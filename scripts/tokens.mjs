import postcss from "postcss";

const usage = {
  primary: "Text, icons and filled tracks",
  secondary: "Placeholders and supporting text",
  tertiary: "Disabled controls and neutral toasts",
  hint: "Highlighted menu items and file previews",
  background: "Backgrounds of cells and panels",
  border: "Outlines and separators",
  accent: "Active switches",
  focus: "Focus rings and active file selection",
  danger: "Invalid fields, alerts and error toasts",
  font: "Font family for Iris controls and surfaces",
  size: "Responsive text size for the inherited size scale",
  px: "Horizontal cell padding",
  py: "Vertical cell padding",
  control: "Switch height and radio diameter",
  "thumb-size": "Switch thumb size derived from the control height",
  "clear-size": "ClearableInput clear button diameter",
  "label-width":
    "Starting label width for horizontal TextField, SelectField and TextAreaField rows. Joined fields share a column up to half the row",
  split: "First pane width in Split",
  "z-index":
    "Starting layer for overlays. The toast viewport sits one level above it",
};

export function tokensFromCss(css) {
  const tokens = {};
  function token(name) {
    const description = usage[name.slice(7)];
    if (!description) throw Error("Missing token usage for " + name);
    return (tokens[name] ??= { description, values: [] });
  }
  postcss.parse(css).walkDecls((decl) => {
    if (decl.prop.startsWith("--iris-")) {
      const rule = decl.parent;
      token(decl.prop).values.push({
        selector: rule.selector,
        media: rule.parent.name === "media" ? rule.parent.params : undefined,
        value: decl.value,
      });
    }
    for (const [, name, fallback] of decl.value.matchAll(
      /var\((--iris-[\w-]+),\s*([^)]+)\)/g,
    )) {
      token(name).fallback = fallback;
    }
  });
  for (const name of new Set(css.match(/--iris-[\w-]+/g))) {
    if (!tokens[name]) throw Error("Missing value or fallback for " + name);
  }
  return tokens;
}

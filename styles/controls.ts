import { defineGlobalStyles } from "@pandacss/dev";
import { surface, focus, disabled } from "./base";

export const controls = defineGlobalStyles({
  ".iris-checkbox, .iris-radio, .iris-switch": {
    ...surface,
    appearance: "none",
    display: "inline-grid",
    placeItems: "center",
    verticalAlign: "middle",
    width: "var(--iris-control)",
    height: "var(--iris-control)",
    padding: "0",
    flexShrink: "0",
    cursor: "pointer",
    "&:focus-visible": focus,
    "&:disabled": disabled,
  },
  ".iris-checkbox": {
    width: "min(1.25em, var(--iris-control))",
    height: "min(1.25em, var(--iris-control))",
    "&:is([data-state=checked],[data-state=indeterminate])": {
      background: "var(--iris-ink)",
      color: "var(--iris-paper)",
      "&:disabled": { background: "var(--iris-disabled)" },
      "@media (forced-colors:active)": {
        background: "Highlight",
        color: "HighlightText",
      },
    },
    "&:focus-visible": { outlineOffset: "2px" },
  },
  ".iris-check": {
    display: "flex",
    "&[data-state=checked] > :last-child, &[data-state=indeterminate] > :first-child":
      {
        display: "none",
      },
  },
  ".iris-radio": { borderRadius: "50%" },
  ".iris-dot": {
    width: "60%",
    height: "60%",
    background: "currentColor",
    borderRadius: "50%",
  },
  ".iris-switch": {
    "--iris-thumb-size": "calc(var(--iris-control) - 6px)",
    width: "calc(var(--iris-control) * 1.9)",
    display: "inline-flex",
    padding: "2px",
    "&[data-state=checked]": {
      background:
        "color-mix(in srgb, var(--iris-accent) 60%, var(--iris-paper))",
      "@media (forced-colors:active)": {
        background: "Highlight",
        color: "HighlightText",
      },
    },
    "&:focus-visible": { outlineColor: "currentColor", outlineOffset: "2px" },
    "&:disabled": { opacity: "0.5" },
  },
  ".iris-switch-thumb": {
    position: "relative",
    insetInlineStart: "0",
    width: "var(--iris-thumb-size)",
    height: "var(--iris-thumb-size)",
    background: "currentColor",
    "&[data-state=checked]": {
      insetInlineStart: "calc(100% - var(--iris-thumb-size))",
    },
    "@media (forced-colors:active)": { forcedColorAdjust: "none" },
  },
  ".iris-slider": {
    ...surface,
    position: "relative",
    display: "flex",
    width: "100%",
    height: "calc(1.33em + 2 * var(--iris-py) + 2px)",
    isolation: "isolate",
    overflow: "hidden",
    touchAction: "none",
    userSelect: "none",
    cursor: "ew-resize",
    "&[data-disabled]": { opacity: "0.4", cursor: "default" },
    "&[data-orientation=vertical]": {
      height: "10rem",
      width: "calc(1.33em + 2 * var(--iris-py) + 2px)",
      cursor: "ns-resize",
      flexDirection: "column",
    },
    "&:has(.iris-thumb:focus-visible)::after": {
      content: '""',
      position: "absolute",
      inset: "0",
      pointerEvents: "none",
      outline: "2px solid var(--iris-accent)",
      outlineOffset: "-2px",
    },
  },
  ".iris-track": { position: "absolute", inset: "0" },
  ".iris-range": {
    position: "absolute",
    height: "100%",
    background: "var(--iris-ink)",
    "&[data-orientation=vertical]": { width: "100%", height: "auto" },
    "@media (forced-colors:active)": {
      background: "Highlight",
      forcedColorAdjust: "none",
    },
  },
  ".iris-thumb": {
    display: "block",
    width: "2px",
    height: "2px",
    outline: "none",
    "&:focus-visible::after": {
      content: '""',
      position: "absolute",
      background: "var(--iris-accent)",
      width: "2px",
      insetBlock: "-50vh",
    },
    "&[data-orientation=vertical]:focus-visible::after": {
      height: "2px",
      width: "auto",
      insetInline: "-50vw",
      insetBlock: "0",
    },
  },
  ".iris-select, .iris-summary": {
    justifyContent: "space-between",
    gap: "1rem",
  },
  ".iris-select > :first-child": {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  ".iris-select[data-placeholder]": { color: "var(--iris-muted)" },
  ".iris-chevron": {
    width: "0.875em",
    height: "0.875em",
    flexShrink: "0",
  },
  "[data-state=open] > .iris-chevron": {
    transform: "rotate(180deg)",
  },
  ".iris-heading": { margin: "0", padding: "0", display: "flex" },
  ".iris-summary": { width: "100%" },
  "*:has(> .iris-heading) + * > .iris-heading": { marginTop: "-1px" },
  ".iris-panel": {
    ...surface,
    padding: "var(--iris-px)",
    marginTop: "-1px",
    "&:focus-visible": focus,
    "&[hidden]": { display: "none" },
  },
  ".iris-tablist > .iris-button": { flex: "1" },
});

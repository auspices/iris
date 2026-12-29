import { defineGlobalStyles, defineStyles } from "@pandacss/dev";

export const surface = defineStyles({
  boxSizing: "border-box",
  margin: "0",
  border: "1px solid var(--iris-border)",
  borderRadius: "0",
  background: "var(--iris-background)",
  color: "var(--iris-primary)",
  font: "400 var(--iris-size)/1.33 var(--iris-font)",
  letterSpacing: "normal",
  WebkitFontSmoothing: "antialiased",
  minWidth: "0",
});
export const focus = defineStyles({
  outline: "2px solid var(--iris-focus)",
  outlineOffset: "-3px",
  zIndex: "1",
  position: "relative",
});
export const disabled = defineStyles({
  color: "var(--iris-tertiary)",
  borderColor: "var(--iris-tertiary)",
  cursor: "default",
});

// Overlap every track on both axes. The starting padding keeps the outer
// edges flush, even when a cell spans tracks or contains another Joined.
const joinedGrid = defineStyles({
  display: "grid",
  boxSizing: "border-box",
  paddingBlockStart: "1px",
  paddingInlineStart: "1px",
  alignItems: "stretch",
  justifyItems: "stretch",
  "& > *": { marginBlockStart: "-1px", marginInlineStart: "-1px" },
  "& > :is(.iris-input,.iris-progress,.iris-upload,.iris-slider,.iris-table)": {
    width: "auto",
  },
});

export const base = defineGlobalStyles({
  ".iris-table": {
    ...surface,
    borderCollapse: "collapse",
    width: "100%",
    textAlign: "start",
  },
  ".iris-table :is(th,td)": {
    fontWeight: "normal",
    textAlign: "start",
    border: "1px solid var(--iris-border)",
    padding: "var(--iris-py) var(--iris-px)",
  },
  // Keep native table sizing. The sole action covers padding and spanning rows.
  ".iris-table :is(th,td):has(> .iris-table-action:only-child)": {
    position: "relative",
    "& > .iris-table-action": {
      position: "static",
      gap: "0.5em",
      textUnderlineOffset: "0.15em",
      "&::after": { content: '""', position: "absolute", inset: "0" },
      "&:focus-visible": { outline: "none" },
    },
    "&:has(> .iris-table-action:focus-visible)": focus,
    "&:has(> .iris-table-action:hover:not(:disabled))": {
      background: "var(--iris-hint)",
    },
  },
  ".iris-definitions": {
    ...surface,
    display: "grid",
    gridTemplateColumns: "fit-content(45%) minmax(0,1fr)",
    borderWidth: "1px 0 0 1px",
  },
  ".iris-definitions > :is(dt,dd)": {
    margin: "0",
    padding: "var(--iris-py) var(--iris-px)",
    border: "solid var(--iris-border)",
    borderWidth: "0 1px 1px 0",
    overflowWrap: "anywhere",
  },
  // The outer grid draws the top and start edges. Overlap those edges
  // when a nested list supplies the entire definition.
  ".iris-definitions > dd:has(> :is(.iris-definitions,.iris-definition-rows):only-child)":
    {
      display: "grid",
      gridTemplateColumns: "minmax(0,1fr)",
      padding: "0",
      border: "0",
      "& > dl": { marginBlockStart: "-1px", marginInlineStart: "-1px" },
    },
  ".iris-definition-rows": {
    margin: "0",
    padding: "0",
    overflowWrap: "anywhere",
    "& > .iris-joined > dt": { maxWidth: "45%", flexShrink: "0" },
    "& > .iris-joined > dd": {
      flex: "1 1 auto",
      display: "block",
      alignContent: "center",
      // A nested list or a single outlined control supplies its own border.
      "&:has(> :is(.iris-joined,.iris-cell,.iris-definitions):only-child)": {
        display: "grid",
        gridTemplateColumns: "minmax(0,1fr)",
        alignContent: "stretch",
        alignItems: "stretch",
        padding: "0",
        border: "0",
      },
      "& > a.iris-button:only-child": {
        justifyContent: "start",
        textAlign: "start",
      },
    },
  },
  ".iris-stack, .iris-joined": {
    display: "flex",
    minWidth: "0",
    flexDirection: "row",
    "&[data-direction=vertical], &[data-orientation=vertical]": {
      flexDirection: "column",
    },
    "& > *": { minWidth: "0" },
  },
  ".iris-stack": {
    "&[data-wrap]": { flexWrap: "wrap" },
    "&[data-gap=small]": { gap: "0.5rem" },
    "&[data-gap=medium]": { gap: "1rem" },
    "&[data-gap=large]": { gap: "2rem" },
  },
  ".iris-joined": {
    "&[data-grid][data-direction=horizontal]": joinedGrid,
    "&[data-grid][data-direction=responsive]": {
      "@media (min-width: 48em)": joinedGrid,
    },
    "&[data-equal] > *": { flex: "1 1 0" },
    "&:is([data-direction=vertical],[data-orientation=vertical]) > * + *": {
      marginBlockStart: "-1px",
    },
    "&:not([data-direction=vertical],[data-orientation=vertical]) > * + *": {
      marginInlineStart: "-1px",
    },
    "&[data-direction=responsive]": {
      "@media (width < 48em)": {
        flexDirection: "column",
        "& > * + *": { marginInlineStart: "0", marginBlockStart: "-1px" },
      },
    },
    "& > :focus-within": { zIndex: "1" },
  },
  ".iris-grid": { display: "grid", gap: "1rem" },
  ".iris-cell": {
    ...surface,
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    padding: "var(--iris-py) var(--iris-px)",

    "&:focus-visible": focus,
    "&:disabled": disabled,
    "&[aria-invalid=true]": { borderColor: "var(--iris-danger)" },
  },
  ".iris-button": {
    display: "inline-flex",
    justifyContent: "center",
    cursor: "pointer",
    textDecoration: "none",
    userSelect: "none",
    appearance: "none",
    "&:hover:not(:disabled)": { color: "var(--iris-secondary)" },
    "&:is([aria-current=page],[aria-pressed=true],[aria-selected=true],[data-state=on])":
      {
        boxShadow: "inset 0 0 0 2px currentColor",
        textDecoration: "underline",
      },
    "&:active:not(:disabled)": {
      background: "var(--iris-primary)",
      color: "var(--iris-background)",
    },
  },
  ".iris-input": {
    display: "block",
    width: "100%",
    appearance: "none",
    "&:focus": focus,
    "&::placeholder": { color: "var(--iris-secondary)", opacity: "1" },
    "&:hover::placeholder": { textDecoration: "underline" },
    "&[type=file]::file-selector-button": {
      background: "transparent",
      color: "inherit",
      font: "inherit",
      border: "none",
      padding: "0",
      marginInlineEnd: "1rem",
      textDecoration: "underline",
      cursor: "pointer",
    },
  },
  "textarea.iris-input": { resize: "vertical" },
  // Let the input take the space left after labels, selects and actions.
  ":where(.iris-joined[data-direction=horizontal]) > .iris-input": {
    flex: "1 1 0%",
  },
  ":where(.iris-joined[data-direction=responsive]) > .iris-input": {
    "@media (min-width: 48em)": { flex: "1 1 0%" },
  },
  ".iris-label": { cursor: "pointer", overflowWrap: "anywhere" },
  ".iris-joined[data-direction=horizontal]:not([data-grid]) > .iris-label": {
    flexShrink: "0",
    maxWidth: "50%",
  },
  ".iris-field": { minWidth: "0", flex: "1 1 auto" },
  ".iris-field .iris-joined[data-direction=horizontal] > .iris-label": {
    // Prefer the natural label width. Allow long words to wrap at the cap.
    flex: "0 0 auto",
    minWidth: "min(var(--iris-label-width, 30%), 50%)",
  },
  ".iris-field .iris-joined[data-direction=horizontal] > .iris-select": {
    flex: "1 1 0%",
  },
  // Share the divider across sibling fields. Keep hints, errors, vertical
  // fields and other joined controls on full rows.
  ".iris-joined[data-direction=vertical]:not([data-grid],[data-equal]):has(> .iris-field ~ .iris-field)":
    {
      "@supports (grid-template-columns: subgrid)": {
        display: "grid",
        gridTemplateColumns:
          "minmax(min(var(--iris-label-width, 30%), 50%), max-content) minmax(50%, 1fr)",
        "& > *, & > .iris-field > *": { gridColumn: "1 / -1" },
        "& > .iris-field, & > .iris-field > .iris-joined[data-direction=horizontal]":
          {
            display: "grid",
            gridTemplateColumns: "subgrid",
          },
        "& > .iris-field > .iris-joined[data-direction=horizontal]": {
          "& > .iris-label": { minWidth: "0", maxWidth: "none" },
          "& > .iris-input": { width: "auto" },
        },
      },
    },
  ".iris-validation, .iris-field > :is(.iris-hint,.iris-error)": {
    ...surface,
    display: "block",
    fontSize: "min(0.875rem, var(--iris-size))",
    padding: "calc(var(--iris-py) / 2) var(--iris-px)",
    color: "var(--iris-danger)",
    overflowWrap: "anywhere",
  },
  ".iris-field > .iris-hint": { color: "var(--iris-secondary)" },
  // A message can follow the control directly, outside a vertical Joined.
  ".iris-field > :is(.iris-hint,.iris-error), :not(.iris-joined) > * + .iris-validation":
    {
      marginBlockStart: "-1px",
    },
  ".iris-separator": {
    border: "none",
    borderBlockStart: "1px solid var(--iris-border)",
    "&[data-orientation=vertical]": {
      width: "0",
      borderBlockStart: "none",
      borderInlineStart: "1px solid var(--iris-border)",
      alignSelf: "stretch",
      minHeight: "1em",
    },
    margin: "0",
    width: "100%",
  },
  ".iris-truncate": {
    display: "block",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    minWidth: "0",
  },
  ".iris-notice[role=alert]": {
    color: "var(--iris-danger)",
    borderColor: "currentColor",
  },
  ".iris-progress": {
    ...surface,
    appearance: "none",
    width: "100%",
    height: "calc(1.33em + 2 * var(--iris-py) + 2px)",
    display: "block",
    accentColor: "var(--iris-primary)",
    "&::-webkit-progress-bar": { background: "var(--iris-background)" },
    "&::-webkit-progress-value": { background: "var(--iris-primary)" },
    "&::-moz-progress-bar": { background: "var(--iris-primary)" },
  },
  ".iris-upload": {
    position: "relative",
    isolation: "isolate",
    width: "100%",
    font: "400 var(--iris-size)/1.33 var(--iris-font)",
  },
  ".iris-readout": {
    position: "absolute",
    inset: "0",
    paddingInline: "var(--iris-px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "0.5rem",
    pointerEvents: "none",
    color: "white",
    mixBlendMode: "difference",
    "& > :first-child": {
      minWidth: "0",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
    },
    "@media (forced-colors:active)": {
      mixBlendMode: "normal",
      color: "CanvasText",
      background: "Canvas",
    },
  },
  ".iris-spinner": {
    display: "inline-flex",
    verticalAlign: "middle",
    flexShrink: "0",
    width: "1.5em",
    height: "1.5em",
    "@media (prefers-reduced-motion:no-preference)": {
      animation: "iris-spin 833.33ms steps(12) infinite",
    },
  },
  "@keyframes iris-spin": { to: { transform: "rotate(360deg)" } },
  ".iris-skeleton": {
    display: "inline-block",
    minHeight: "1em",
    width: "100%",
    background: "var(--iris-hint)",
    color: "transparent",
  },
});

import type { ComponentProps, ReactElement, ReactNode } from "react";
import {
  Button,
  Cell,
  Joined,
  type ButtonProps,
  type JoinedProps,
} from "./base.js";
import { classes, type Size } from "./internal.js";

type BoxProps = ComponentProps<"div"> & {
  /** Override the inherited control size. */
  size?: Size;
};

/** Group content in a plain div that can establish a local Iris size without drawing an outline. */
export function Box({ size, className, ...props }: BoxProps) {
  return (
    <div
      data-iris-size={size}
      {...props}
      className={classes("iris-box", className)}
    />
  );
}

/** Apply theme colors and typography to a subtree. Set data-iris-theme on html to include body portals. */
export function Surface({
  theme,
  className,
  ...props
}: BoxProps & {
  /** Override inherited colors for this subtree only. */
  theme?: "light" | "dark";
}) {
  return (
    <Box
      {...props}
      data-iris-theme={theme}
      className={classes("iris-surface", className)}
    />
  );
}

/** Add a non-interactive section heading inside ActionList. Label the list separately for assistive technology. */
export function ActionLabel({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={classes("iris-menu-label", className)} />;
}

/** Join exactly two children in a 25/75 split. Override --iris-split for a different first column. */
export function Split({
  children,
  className,
  ...props
}: Omit<JoinedProps, "children" | "equal" | "columns"> & {
  /** First and second panes, in reading order. */
  children: [ReactNode, ReactNode];
}) {
  return (
    <Joined {...props} className={classes("iris-split", className)}>
      {children}
    </Joined>
  );
}

/** Reserve a responsive frame with a width-to-height ratio. The optional height limit caps its width. */
export function AspectRatio({
  ratio = 1,
  style,
  maxHeight,
  ...props
}: BoxProps & {
  /** Width divided by height. Defaults to 1 for a square. */
  ratio?: number;
  /** Height limit in pixels used to calculate the maximum width. */
  maxHeight?: number;
}) {
  return (
    <Box
      {...props}
      style={{
        width: "100%",
        aspectRatio: ratio,
        maxWidth: maxHeight == null ? undefined : maxHeight * ratio,
        ...style,
      }}
    />
  );
}

/** Show a crossed frame for unavailable media. Give it dimensions or an aspect ratio. */
export function Placeholder({ children, className, ...props }: BoxProps) {
  return (
    <Box {...props} className={classes("iris-placeholder", className)}>
      <svg width="100%" height="100%" aria-hidden="true" stroke="currentColor">
        <line x2="100%" y2="100%" />
        <line x1="100%" y2="100%" />
      </svg>
      {children}
    </Box>
  );
}

/** Apply Iris typography and spacing to semantic headings, paragraphs, links and code blocks. */
export function Prose({ className, ...props }: BoxProps) {
  return <Box {...props} className={classes("iris-prose", className)} />;
}

/** Render inline monospace text. Wrap in pre for multiline source. */
export function Code({ className, ...props }: ComponentProps<"code">) {
  return <code {...props} className={classes("iris-code", className)} />;
}

export type TagProps = Omit<ComponentProps<"span">, "children"> & {
  /** Use neutral for status and metadata. The default auto color is derived from the label. */
  tone?: "auto" | "neutral";
} & (
    | {
        /** Stable source for the color. Required for non-text children. */
        label: string;
        /** Visible content, defaulting to the label. */
        children?: ReactNode;
      }
    | {
        /** Omit the label when the text itself determines the color. */
        label?: never;
        /** Plain text used for both the visible label and the color. */
        children: string;
      }
  );

function tagColors(label: string) {
  // Match Eos's stable label colors while choosing readable foregrounds.
  let hash = 0;
  for (let i = 0; i < label.length; i++)
    hash = (31 * hash + label.charCodeAt(i)) | 0;
  const rgb = [(hash >>> 16) & 255, (hash >>> 8) & 255, hash & 255];
  const [r, g, b] = rgb.map((channel) => {
    const v = channel / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  const light = 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179;
  return {
    background: "rgb(" + rgb.join(",") + ")",
    color: light ? "black" : "white",
  };
}

/** Color a category deterministically by its text. Supply label for linked content and tone="neutral" for metadata. */
export function Tag({
  label,
  tone = "auto",
  children,
  className,
  style,
  ...props
}: TagProps) {
  return (
    <span
      {...props}
      className={classes("iris-tag", className)}
      style={
        tone === "neutral"
          ? style
          : { ...tagColors(label ?? children), ...style }
      }
    >
      {children ?? label}
    </span>
  );
}

/** Keep an outlined cell in place during work. Its busy state controls the loading indicator. */
export function LoadingCell({
  loading = true,
  children,
  ...props
}: BoxProps & {
  /** Mark the cell busy. Defaults to true. */
  loading?: boolean;
}) {
  return (
    <Cell {...props} aria-busy={loading}>
      {children ?? " "}
    </Cell>
  );
}

/** Provide native button and keyboard behavior for an action with no visible cell border or padding. */
export function PlainButton({
  className,
  type = "button",
  ...props
}: ComponentProps<"button">) {
  return (
    <button
      type={type}
      {...props}
      className={classes("iris-plain", className)}
    />
  );
}

const icons = {
  plus: <path d="M2 8h12M8 2v12" />,
  close: <path d="M3 3l10 10M3 13L13 3" />,
  down: <path d="M2 5l6 6 6-6" />,
  up: <path d="M2 11l6-6 6 6" />,
  left: <path d="M11 2L5 8l6 6" />,
  right: <path d="M5 2l6 6-6 6" />,
  more: (
    <g fill="currentColor" stroke="none">
      {[3, 8, 13].map((x) => (
        <circle key={x} cx={x} cy="8" r="1.4" />
      ))}
    </g>
  ),
  check: <path d="M2 8l4 4 8-9" />,
  minus: <path d="M2 8h12" />,
};
export type IconName = keyof typeof icons;

/** Render a decorative built-in SVG at the current text size. Give the containing control an accessible name. */
export function Icon({
  name,
  ...props
}: ComponentProps<"svg"> & {
  /** Built-in glyph to render. */
  name: IconName;
}) {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      {...props}
    >
      {icons[name]}
    </svg>
  );
}

/** Display a named glyph or custom SVG in a compact Button with a required accessible label. */
export function IconButton({
  icon,
  label,
  variant = "outlined",
  className,
  ...props
}: Omit<ButtonProps, "children"> & {
  /** Built-in Icon name or a rendered icon element such as a Phosphor SVG. */
  icon: IconName | ReactElement;
  /** Accessible button name, even when only the icon is visible. */
  label: string;
  /** Use floating for actions over media and outlined inside a Joined row. */
  variant?: "outlined" | "floating";
}) {
  return (
    <Button
      aria-label={label}
      className={classes(
        variant === "floating" ? "iris-floating-button" : "iris-icon-button",
        className,
      )}
      {...props}
    >
      {typeof icon === "string" ? <Icon name={icon} /> : icon}
    </Button>
  );
}

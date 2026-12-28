import type { ComponentProps, ReactElement, ReactNode } from "react";
import {
  Button,
  Cell,
  Joined,
  type ButtonProps,
  type JoinedProps,
} from "./base.js";
import { classes, type Size } from "./internal.js";

type BoxProps = ComponentProps<"div"> & { size?: Size };
export function Box({ size, className, ...props }: BoxProps) {
  return (
    <div
      data-iris-size={size}
      {...props}
      className={classes("iris-box", className)}
    />
  );
}
export function Surface({
  theme,
  className,
  ...props
}: BoxProps & { theme?: "light" | "dark" }) {
  return (
    <Box
      {...props}
      data-iris-theme={theme}
      className={classes("iris-surface", className)}
    />
  );
}
export function ActionLabel({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={classes("iris-menu-label", className)} />;
}
export function Split({
  children,
  className,
  ...props
}: Omit<JoinedProps, "children" | "equal" | "columns"> & {
  children: [ReactNode, ReactNode];
}) {
  return (
    <Joined {...props} className={classes("iris-split", className)}>
      {children}
    </Joined>
  );
}
export function AspectRatio({
  ratio = 1,
  style,
  maxHeight,
  ...props
}: BoxProps & { ratio?: number; maxHeight?: number }) {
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
export function Prose({ className, ...props }: BoxProps) {
  return <Box {...props} className={classes("iris-prose", className)} />;
}
export function Code({ className, ...props }: ComponentProps<"code">) {
  return <code {...props} className={classes("iris-code", className)} />;
}

export type TagProps = Omit<ComponentProps<"span">, "children"> & {
  tone?: "auto" | "neutral";
} & (
    | { label: string; children?: ReactNode }
    | { label?: never; children: string }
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

export function LoadingCell({
  loading = true,
  children,
  ...props
}: BoxProps & { loading?: boolean }) {
  return (
    <Cell {...props} aria-busy={loading}>
      {children ?? " "}
    </Cell>
  );
}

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
export function Icon({
  name,
  ...props
}: ComponentProps<"svg"> & { name: IconName }) {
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
export function IconButton({
  icon,
  label,
  className,
  ...props
}: Omit<ButtonProps, "children"> & {
  icon: IconName | ReactElement;
  label: string;
}) {
  return (
    <Button
      aria-label={label}
      className={classes("iris-icon-button", className)}
      {...props}
    >
      {typeof icon === "string" ? <Icon name={icon} /> : icon}
    </Button>
  );
}

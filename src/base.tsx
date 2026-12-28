import { useId, type ComponentProps, type ReactNode } from "react";
import { classes, type Size } from "./internal.js";

type Container = ComponentProps<"div">;
type Sized = { size?: Size };
type Direction = "horizontal" | "vertical";

export type StackProps = Container &
  Sized & {
    direction?: Direction;
    gap?: "none" | "small" | "medium" | "large";
    wrap?: boolean;
  };
export function Stack({
  direction = "vertical",
  gap = "medium",
  wrap,
  size,
  className,
  ...props
}: StackProps) {
  return (
    <div
      {...props}
      className={classes("iris-stack", className)}
      data-iris-size={size}
      data-direction={direction}
      data-gap={gap}
      data-wrap={wrap || undefined}
    />
  );
}

type Placement = {
  /** Columns occupied in a parent Joined grid. */
  span?: number | "full";
  rowSpan?: number;
};

function placement({
  span,
  rowSpan,
  style,
}: Placement & Pick<Container, "style">) {
  if (span == null && rowSpan == null) return style;
  return {
    gridColumn: span === "full" ? "1 / -1" : span && `span ${span}`,
    gridRow: rowSpan && `span ${rowSpan}`,
    ...style,
  };
}

export type JoinedProps = Container &
  Sized &
  Placement & {
    direction?: Direction | "responsive";
    equal?: boolean;
    /** Equal column count or CSS grid template. Use responsive to stack below 48em. */
    columns?: number | string;
  };
export function Joined({
  direction = "horizontal",
  equal,
  columns,
  span,
  rowSpan,
  style,
  size,
  className,
  ...props
}: JoinedProps) {
  const position = placement({ span, rowSpan, style });
  const template =
    typeof columns === "number"
      ? `repeat(${columns}, minmax(0, 1fr))`
      : columns;
  return (
    <div
      {...props}
      className={classes("iris-joined", className)}
      data-iris-size={size}
      data-direction={direction}
      data-equal={equal || undefined}
      data-grid={columns != null || undefined}
      style={
        template == null
          ? position
          : { gridTemplateColumns: template, ...position }
      }
    />
  );
}

export function Grid({
  minWidth = "16rem",
  size,
  style,
  className,
  ...props
}: Container & Sized & { minWidth?: string }) {
  return (
    <div
      {...props}
      data-iris-size={size}
      className={classes("iris-grid", className)}
      style={{
        gridTemplateColumns:
          "repeat(auto-fit,minmax(min(100%," + minWidth + "),1fr))",
        ...style,
      }}
    />
  );
}

export function Cell({
  size,
  className,
  span,
  rowSpan,
  style,
  ...props
}: Container & Sized & Placement) {
  return (
    <div
      {...props}
      className={classes("iris-cell", className)}
      data-iris-size={size}
      style={placement({ span, rowSpan, style })}
    />
  );
}

export type ButtonProps = ComponentProps<"button"> & Sized;
export function Button({
  type = "button",
  size,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      {...props}
      className={classes("iris-cell iris-button", className)}
      data-iris-size={size}
    />
  );
}

export function ButtonLink({
  size,
  className,
  ...props
}: ComponentProps<"a"> & Sized) {
  return (
    <a
      {...props}
      className={classes("iris-cell iris-button", className)}
      data-iris-size={size}
    />
  );
}

export type InputProps = Omit<ComponentProps<"input">, "size"> & Sized;
export function Input({ size, className, ...props }: InputProps) {
  return (
    <input
      {...props}
      className={classes("iris-cell iris-input", className)}
      data-iris-size={size}
    />
  );
}

export function TextArea({
  size,
  className,
  ...props
}: ComponentProps<"textarea"> & Sized) {
  return (
    <textarea
      {...props}
      className={classes("iris-cell iris-input", className)}
      data-iris-size={size}
    />
  );
}

export function Label({
  size,
  className,
  ...props
}: ComponentProps<"label"> & Sized) {
  return (
    <label
      {...props}
      className={classes("iris-cell iris-label", className)}
      data-iris-size={size}
    />
  );
}

export type TextFieldProps = InputProps & {
  label: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  direction?: Direction;
};
export function TextField({
  id,
  label,
  description,
  error,
  direction = "horizontal",
  size,
  "aria-describedby": describedBy,
  ...props
}: TextFieldProps) {
  const generated = useId();
  const inputId = id ?? generated;
  const details = [
    describedBy,
    description && generated + "-hint",
    error && generated + "-error",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div className="iris-field" data-iris-size={size}>
      <Joined direction={direction}>
        <Label htmlFor={inputId}>{label}</Label>
        <Input
          {...props}
          id={inputId}
          aria-invalid={error ? true : props["aria-invalid"]}
          aria-describedby={details || undefined}
        />
      </Joined>
      {description && (
        <div id={generated + "-hint"} className="iris-hint">
          {description}
        </div>
      )}
      {error && (
        <div id={generated + "-error"} role="alert" className="iris-error">
          {error}
        </div>
      )}
    </div>
  );
}

export function Separator({
  className,
  orientation = "horizontal",
  decorative,
  ...props
}: ComponentProps<"hr"> & { orientation?: Direction; decorative?: boolean }) {
  return (
    <hr
      role={decorative ? "none" : undefined}
      data-orientation={orientation}
      aria-orientation={decorative ? undefined : orientation}
      {...props}
      className={classes("iris-separator", className)}
    />
  );
}

export function Truncate({ className, ...props }: ComponentProps<"span">) {
  return <span {...props} className={classes("iris-truncate", className)} />;
}

export function Notice({ size, className, ...props }: Container & Sized) {
  return (
    <div
      role="status"
      data-iris-size={size}
      {...props}
      className={classes("iris-cell iris-notice", className)}
    />
  );
}

export function UploadProgress({
  label,
  value,
  size,
  className,
  ...props
}: Omit<ComponentProps<"div">, "children"> &
  Sized & { label: string; value: number }) {
  const percent = Math.max(0, Math.min(100, value));
  return (
    <div
      {...props}
      data-iris-size={size}
      className={classes("iris-upload", className)}
    >
      <Progress aria-label={label} value={percent} />
      <span className="iris-readout" aria-hidden="true">
        <span>{label}</span>
        <span>{Math.floor(percent)}%</span>
      </span>
    </div>
  );
}

export function Progress({
  size,
  className,
  max = 100,
  ...props
}: ComponentProps<"progress"> & Sized) {
  return (
    <progress
      data-iris-size={size}
      {...props}
      max={max}
      className={classes("iris-progress", className)}
    />
  );
}

export function Spinner({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      role="status"
      aria-label="Loading"
      {...props}
      className={classes("iris-spinner", className)}
    >
      <svg
        viewBox="0 0 24 24"
        width="100%"
        height="100%"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d="M12 1v5"
            transform={`rotate(${-30 * i} 12 12)`}
            opacity={1 - i / 12}
          />
        ))}
      </svg>
    </span>
  );
}

export function Skeleton({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      {...props}
      className={classes("iris-skeleton", className)}
    />
  );
}

export function Table({
  size,
  className,
  ...props
}: ComponentProps<"table"> & Sized) {
  return (
    <table
      {...props}
      data-iris-size={size}
      className={classes("iris-table", className)}
    />
  );
}

export function TableButton({
  className,
  type = "button",
  ...props
}: ComponentProps<"button">) {
  return (
    <button
      type={type}
      {...props}
      className={classes("iris-plain iris-table-action", className)}
    />
  );
}

export function TableLink({ className, ...props }: ComponentProps<"a">) {
  return (
    <a
      {...props}
      className={classes("iris-plain iris-table-action", className)}
    />
  );
}

export function DefinitionList({
  size,
  className,
  ...props
}: ComponentProps<"dl"> & Sized) {
  return (
    <dl
      {...props}
      data-iris-size={size}
      className={classes("iris-definitions", className)}
    />
  );
}

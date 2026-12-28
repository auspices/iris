import type { ComponentProps, Key, ReactNode } from "react";
import { classes, type Size } from "./internal.js";

type Container = ComponentProps<"div">;
type Sized = {
  /** Override the inherited control size. */
  size?: Size;
};
type Direction = "horizontal" | "vertical";

export type StackProps = Container &
  Sized & {
    /** Stack vertically by default or set horizontal for a row. */
    direction?: Direction;
    /** Space between children. Defaults to medium (1rem). */
    gap?: "none" | "small" | "medium" | "large";
    /** Allow children to continue onto another line. */
    wrap?: boolean;
  };

/** Arrange children with a gap. Use Joined when adjacent controls should share an outline. */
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
  /** Columns occupied in a parent Joined grid. Use full to span the entire row. */
  span?: number | "full";
  /** Number of parent Joined grid rows to occupy. */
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
    /** Use responsive for a column below 48em and a row or grid above it. Defaults to horizontal. */
    direction?: Direction | "responsive";
    /** Give each child the same share of the available row or column. */
    equal?: boolean;
    /** Equal column count or CSS grid template. Use responsive to stack below 48em. */
    columns?: number | string;
  };

/** Share one border between adjacent controls. Rows run horizontally unless you set direction. Set columns for a grid. */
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

/** Lay out as many equal columns as fit the minimum width. Use Joined with columns for shared outlines. */
export function Grid({
  minWidth = "16rem",
  size,
  style,
  className,
  ...props
}: Container &
  Sized & {
    /** Minimum CSS track width, capped at the container width. Defaults to 16rem. */
    minWidth?: string;
  }) {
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

/** Give text or custom content the same outline and padding as a control. Can span tracks in a Joined grid. */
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

/** Perform an action. Set type="submit" to submit a form or use ButtonLink for navigation. */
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

/** Navigate with a native anchor styled like a Button. Provide href for keyboard access. */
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

/** Render a native input with an Iris outline. Pair its id with Label or use TextField for a labeled row. */
export function Input({ size, className, ...props }: InputProps) {
  return (
    <input
      {...props}
      className={classes("iris-cell iris-input", className)}
      data-iris-size={size}
    />
  );
}

/** Render a multiline native control. Use rows for initial height and associate a Label by id. */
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

/** Connect an outlined caption to a control via htmlFor. Place them together in Joined. */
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

/** Draw a horizontal or vertical rule. Use decorative when the division has no semantic meaning. */
export function Separator({
  className,
  orientation = "horizontal",
  decorative,
  ...props
}: ComponentProps<"hr"> & {
  /** Direction of the line. Defaults to horizontal. */
  orientation?: Direction;
  /** Remove the separator role when the rule is purely visual. */
  decorative?: boolean;
}) {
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

/** Show one line with an ellipsis when its parent constrains the width. The full text stays in the DOM. */
export function Truncate({ className, ...props }: ComponentProps<"span">) {
  return <span {...props} className={classes("iris-truncate", className)} />;
}

/** Announce an inline status. Set role="alert" for an urgent error or use useToast for temporary messages. */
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

/** Show a filename and whole percentage over a full-width track. The host performs the upload. */
export function UploadProgress({
  label,
  value,
  size,
  className,
  ...props
}: Omit<ComponentProps<"div">, "children"> &
  Sized & {
    /** Visible filename and accessible name of the progress bar. */
    label: string;
    /** Percentage complete, clamped to 0–100. */
    value: number;
  }) {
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

/** Render a native progress bar. Supply an accessible name and omit value for indeterminate progress. */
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

/** Show a twelve-spoke status indicator labeled Loading. It stays still when motion is reduced. */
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

/** Reserve space while content loads. Hidden from assistive technology, so announce loading separately. */
export function Skeleton({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      {...props}
      className={classes("iris-skeleton", className)}
    />
  );
}

/** Style a semantic table. Supply native thead, tbody, th and td elements and set aria-sort on sortable headers. */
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

/** Make a whole th or td activate a button by placing it as the only child. Keep aria-sort on the th. */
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

/** Make a whole th or td navigable. Supply href and place this anchor as the cell's only child. */
export function TableLink({ className, ...props }: ComponentProps<"a">) {
  return (
    <a
      {...props}
      className={classes("iris-plain iris-table-action", className)}
    />
  );
}

export type Definition = {
  /** Stable identity when rows can be inserted or reordered. */
  key?: Key;
  term: ReactNode;
} & (
  | { definitions: readonly Definition[]; definition?: never }
  | ({ definition?: ReactNode; definitions?: never } & Pick<
      ComponentProps<"a">,
      "href" | "target" | "rel"
    >)
);

export type DefinitionListProps = Omit<ComponentProps<"dl">, "children"> &
  Sized &
  (
    | { children?: ReactNode; definitions?: never }
    | {
        /** Fit each term to its row. Supply nested definitions, a link, or a React value. */
        definitions: readonly Definition[];
        children?: never;
      }
  );

function renderDefinitions(
  definitions: readonly Definition[],
  { size, className, ...props }: ComponentProps<"dl"> & Sized = {},
) {
  const rows: ReactNode[] = [];
  definitions.forEach((row, index) => {
    let value: ReactNode;
    if (row.definitions) {
      value = renderDefinitions(row.definitions);
      if (!value) return;
    } else {
      const { definition, href, target, rel } = row;
      if (
        definition == null ||
        typeof definition === "boolean" ||
        definition === ""
      )
        return;
      value = href ? (
        <ButtonLink href={href} target={target} rel={rel}>
          {definition}
        </ButtonLink>
      ) : (
        definition
      );
    }
    rows.push(
      <Joined key={row.key ?? index}>
        <dt className="iris-cell">{row.term}</dt>
        <dd className="iris-cell">{value}</dd>
      </Joined>,
    );
  });
  if (!rows.length) return null;
  return (
    <dl
      {...props}
      data-iris-size={size}
      className={classes("iris-definition-rows iris-joined", className)}
      data-direction="vertical"
    >
      {rows}
    </dl>
  );
}

/** Supply alternating dt and dd children for aligned columns or definitions for individually sized, nestable rows. */
export function DefinitionList({
  size,
  className,
  definitions,
  children,
  ...props
}: DefinitionListProps) {
  if (definitions)
    return renderDefinitions(definitions, { ...props, size, className });
  return (
    <dl
      {...props}
      data-iris-size={size}
      className={classes("iris-definitions", className)}
    >
      {children}
    </dl>
  );
}

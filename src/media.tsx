"use client";
import {
  useCallback,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Avatar as A, ToggleGroup as Group } from "radix-ui";
import { PlainButton, Placeholder } from "./content.js";
import { Spinner } from "./base.js";
import { classes } from "./internal.js";

/** Display a small circular image or fallback content with the same accessible name. */
export function Avatar({
  src,
  alt,
  fallback,
  className,
  ...props
}: ComponentProps<typeof A.Root> & {
  /** Image URL. Omit it to show the fallback. */
  src?: string;
  /** Accessible name shared by the avatar and its fallback. */
  alt: string;
  /** Content such as initials while the image is unavailable. */
  fallback: ReactNode;
}) {
  return (
    <A.Root {...props} className={classes("iris-avatar", className)}>
      <A.Image src={src} alt={alt} />
      <A.Fallback role="img" aria-label={alt}>
        {fallback}
      </A.Fallback>
    </A.Root>
  );
}

export type ImageProps = Omit<ComponentProps<"img">, "src" | "placeholder"> & {
  /** Full image URL. Supply width and height to reserve space. */
  src: string;
  /** Alternative text. Use an empty string for decorative images. */
  alt: string;
  /** Low-resolution URL or inline data URL, blurred and cropped to the frame during loading. */
  placeholder?: string;
  /** Content on failure. Defaults to a crossed Placeholder. */
  fallback?: ReactNode;
  /** Show a Spinner until the main image loads. */
  indicator?: boolean;
};

/** Reserve space with width and height and replace failed images with a fallback. Changing the source resets loading. */
export function Image({ src, srcSet, ...props }: ImageProps) {
  return (
    <ImageSource
      key={JSON.stringify([src, srcSet])}
      src={src}
      srcSet={srcSet}
      {...props}
    />
  );
}
function ImageSource({
  placeholder,
  indicator,
  fallback,
  onLoad,
  onError,
  ref,
  alt,
  width,
  height,
  ...props
}: ImageProps) {
  const [status, setStatus] = useState<"pending" | "loaded" | "error">(
    "pending",
  );
  const attach = useCallback(
    (node: HTMLImageElement | null) => {
      // A server-rendered image can finish loading before hydration.
      if (node?.complete && node.naturalWidth > 0) setStatus("loaded");
      if (typeof ref === "function") return ref(node);
      if (ref) ref.current = node;
    },
    [ref],
  );
  const ratio = width && height ? Number(width) / Number(height) : undefined;
  if (status === "error")
    return (
      fallback ?? (
        <Placeholder
          role="img"
          aria-label={alt}
          style={{ aspectRatio: ratio ?? 1 }}
        />
      )
    );
  return (
    <span
      className="iris-image"
      style={{ aspectRatio: ratio, maxWidth: width }}
    >
      {status === "pending" && placeholder && (
        <img src={placeholder} alt="" className="iris-preview" />
      )}
      <img
        {...props}
        ref={attach}
        width={width}
        height={height}
        alt={alt}
        onLoad={(e) => {
          setStatus("loaded");
          onLoad?.(e);
        }}
        onError={(e) => {
          setStatus("error");
          onError?.(e);
        }}
      />
      {status === "pending" && indicator && <Spinner />}
    </span>
  );
}

type FileProps = {
  /** Filename displayed below the preview. */
  label: string;
  /** Supporting text outside the filename highlight. */
  meta?: ReactNode;
  /** Preview content such as an Image. */
  children?: ReactNode;
};
function FilePreview({ label, meta, children }: FileProps) {
  return (
    <>
      <span className="iris-file-preview">{children}</span>
      <span className="iris-file-caption">
        <span className="iris-file-name">{label}</span>
      </span>
      {meta != null && <span className="iris-meta">{meta}</span>}
    </>
  );
}

/** Render a file action with a square preview above the label and metadata. Images scale down to fit without cropping. */
export function FileTile({
  label,
  meta,
  children,
  className,
  ...props
}: FileProps & ComponentProps<"button">) {
  return (
    <PlainButton {...props} className={classes("iris-file", className)}>
      <FilePreview label={label} meta={meta}>
        {children}
      </FilePreview>
    </PlainButton>
  );
}

/** Navigate to a file with the same square preview and caption as FileTile. */
export function FileLink({
  label,
  meta,
  children,
  className,
  ...props
}: FileProps & ComponentProps<"a">) {
  return (
    <a {...props} className={classes("iris-plain iris-file", className)}>
      <FilePreview label={label} meta={meta}>
        {children}
      </FilePreview>
    </a>
  );
}

/** Select file IDs with a multiple toggle group. Space toggles selection. Enter or double-click opens a file when onOpen is set. */
export function FileGrid({
  files,
  onOpen,
  className,
  ...props
}: Omit<Group.ToggleGroupMultipleProps, "type" | "children"> & {
  /** Supply a stable string id and filename label per tile. Use children for the preview, meta for details and actions for sibling controls. */
  files: readonly (FileProps & {
    /** The selection value and argument to onOpen. */
    id: string;
    /** Exclude this tile from selection. */
    disabled?: boolean;
    /** Sibling controls outside the tile button, such as a file menu. */
    actions?: ReactNode;
  })[];
  /** Open a tile by ID on double-click or Enter. */
  onOpen?: (id: string) => void;
}) {
  return (
    <Group.Root
      type="multiple"
      {...props}
      className={classes("iris-grid iris-files", className)}
    >
      {files.map(({ id, disabled, actions, ...file }) => {
        const tile = (
          <Group.Item
            key={id}
            value={id}
            disabled={disabled}
            onDoubleClick={onOpen && (() => onOpen(id))}
            onKeyDown={(event) => {
              if (event.key === "Enter" && onOpen) {
                event.preventDefault();
                onOpen(id);
              }
            }}
            className="iris-plain iris-file"
          >
            <FilePreview {...file} />
          </Group.Item>
        );
        return actions == null ? (
          tile
        ) : (
          <div className="iris-file-entry" key={id}>
            {tile}
            <div className="iris-file-actions">{actions}</div>
          </div>
        );
      })}
    </Group.Root>
  );
}

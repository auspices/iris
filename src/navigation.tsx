"use client";

import { Button, ButtonLink, Joined } from "./base.js";
import { Tabs as T, Accordion as A, Collapsible } from "radix-ui";
import {
  forwardRef,
  type ComponentProps,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { Icon } from "./content.js";
import { classes, type Size } from "./internal.js";

/** Coordinate TabList and TabPanel children by matching string values. */
export const Tabs = T.Root;

/** Join the triggers inside Tabs. Provide an accessible name for the list. */
export function TabList({
  className,
  ...props
}: ComponentProps<typeof T.List>) {
  return (
    <T.List
      {...props}
      className={classes("iris-joined iris-tablist", className)}
    />
  );
}

/** Activate the TabPanel with the same value. Place this trigger in TabList. */
export function Tab({
  className,
  size,
  ...props
}: ComponentProps<typeof T.Trigger> & {
  /** Override the inherited control size. */
  size?: Size;
}) {
  return (
    <T.Trigger
      {...props}
      data-iris-size={size}
      className={classes("iris-cell iris-button", className)}
    />
  );
}

/** Display the content for one Tab value, below its TabList inside Tabs. */
export function TabPanel({
  className,
  ...props
}: ComponentProps<typeof T.Content>) {
  return <T.Content {...props} className={classes("iris-panel", className)} />;
}

/** Toggle one independent section with DisclosureTrigger and DisclosureContent. */
export const Disclosure = Collapsible.Root;
/** Toggle the surrounding Disclosure. Use asChild with a Button to keep one focus target. */
export const DisclosureTrigger = Collapsible.Trigger;
/** Show the expandable region of a Disclosure. Add a Cell for an outlined body. */
export const DisclosureContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof Collapsible.Content> & {
    /** Keep children in the HTML and preserve their state while closed. Requires Iris styles. */
    keepMounted?: boolean;
  }
>(function DisclosureContent(
  { keepMounted, className, forceMount, ...props },
  ref,
) {
  return (
    <Collapsible.Content
      {...props}
      ref={ref}
      forceMount={keepMounted || forceMount}
      className={
        keepMounted ? classes("iris-disclosure-mounted", className) : className
      }
    />
  );
});

/** Coordinate expandable sections. Use type="single" with collapsible for zero or one open item, or type="multiple". */
export const Accordion = A.Root;
/** Give one Accordion section a stable value and pair its trigger with its content. */
export const AccordionItem = A.Item;

/** Toggle the containing AccordionItem. Iris supplies the heading, button and disclosure glyph. */
export function AccordionTrigger({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof A.Trigger>, "asChild">) {
  return (
    <A.Header className="iris-heading">
      <A.Trigger
        {...props}
        className={classes("iris-cell iris-button iris-summary", className)}
      >
        {children}
        <Icon name="down" className="iris-chevron" />
      </A.Trigger>
    </A.Header>
  );
}

/** Show the outlined body of the containing AccordionItem below its trigger. */
export function AccordionContent({
  className,
  ...props
}: ComponentProps<typeof A.Content>) {
  return <A.Content {...props} className={classes("iris-panel", className)} />;
}

export type PaginationProps = Omit<ComponentProps<"nav">, "children"> & {
  /** Current one-based page number. */
  page: number;
  /** Total number of pages. No navigation renders below two pages. */
  pageCount: number;
  /** Override the inherited control size. */
  size?: Size;
} & (
    | {
        /** Render buttons that call this function with the next page number. */
        onPageChange: (page: number) => void;
        /** Choose either buttons or links. */
        getPageHref?: never;
      }
    | {
        /** Render links using the URL returned for each page. */
        getPageHref: (page: number) => string;
        /** Choose either buttons or links. */
        onPageChange?: never;
      }
  );

/** Display neighboring pages and previous and next actions. Choose one navigation callback. Hidden for a single page. */
export function Pagination({
  page,
  pageCount,
  onPageChange,
  getPageHref,
  size,
  ...props
}: PaginationProps) {
  if (pageCount <= 1) return null;
  const start = Math.max(1, Math.min(page - 1, pageCount - 2));
  const pages = Array.from(
    { length: Math.min(3, pageCount) },
    (_, i) => start + i,
  );
  function control(target: number, label: string, text: ReactNode) {
    const disabled = target < 1 || target > pageCount;
    const current = target === page ? ("page" as const) : undefined;
    if (getPageHref && !disabled)
      return (
        <ButtonLink
          key={label}
          aria-label={label}
          aria-current={current}
          href={getPageHref(target)}
        >
          {text}
        </ButtonLink>
      );
    return (
      <Button
        key={label}
        aria-label={label}
        aria-current={current}
        disabled={disabled}
        onClick={() => onPageChange?.(target)}
      >
        {text}
      </Button>
    );
  }
  return (
    <nav aria-label="Pagination" {...props}>
      <Joined size={size}>
        {control(page - 1, "Previous page", <Icon name="left" />)}
        {pages.map((n) =>
          control(n, "Page " + n + " of " + pageCount, String(n)),
        )}
        {control(page + 1, "Next page", <Icon name="right" />)}
      </Joined>
    </nav>
  );
}

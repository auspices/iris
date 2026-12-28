"use client";

import { Button, ButtonLink, Joined } from "./base.js";
import { Tabs as T, Accordion as A, Collapsible } from "radix-ui";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "./content.js";
import { classes, type Size } from "./internal.js";

export const Tabs = T.Root;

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
export function Tab({
  className,
  size,
  ...props
}: ComponentProps<typeof T.Trigger> & { size?: Size }) {
  return (
    <T.Trigger
      {...props}
      data-iris-size={size}
      className={classes("iris-cell iris-button", className)}
    />
  );
}
export function TabPanel({
  className,
  ...props
}: ComponentProps<typeof T.Content>) {
  return <T.Content {...props} className={classes("iris-panel", className)} />;
}

export const Disclosure = Collapsible.Root;
export const DisclosureTrigger = Collapsible.Trigger;
export const DisclosureContent = Collapsible.Content;

export const Accordion = A.Root;
export const AccordionItem = A.Item;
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
export function AccordionContent({
  className,
  ...props
}: ComponentProps<typeof A.Content>) {
  return <A.Content {...props} className={classes("iris-panel", className)} />;
}

export type PaginationProps = Omit<ComponentProps<"nav">, "children"> & {
  page: number;
  pageCount: number;
  size?: Size;
} & (
    | { onPageChange: (page: number) => void; getPageHref?: never }
    | { getPageHref: (page: number) => string; onPageChange?: never }
  );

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

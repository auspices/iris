"use client";
import type { ComponentProps } from "react";
import {
  AccessibleIcon as Accessible,
  Direction,
  VisuallyHidden as Hidden,
  Slot as SlotPrimitive,
  Portal as PortalPrimitive,
  unstable_DismissableLayer,
  Toolbar as T,
  Menubar as M,
  NavigationMenu as Nav,
  HoverCard as Hover,
  ScrollArea as Scroll,
  DropdownMenu as Menu,
  Popover as P,
} from "radix-ui";
import { classes, type Size } from "./internal.js";
import { Icon } from "./content.js";

/** Add a spoken label to one decorative icon when no visible text names it. */
export const AccessibleIcon = Accessible.Root;
/** Keep a label available to assistive technology while hiding it visually. */
export const VisuallyHidden = Hidden.Root;
/** Set the reading direction for descendant Radix controls. Set the DOM dir attribute for text and layout too. */
export const DirectionProvider: typeof Direction.Provider = Direction.Provider;
/** Render children into the document body or a supplied container. Local CSS variables follow the target's DOM ancestry. */
export const Portal = PortalPrimitive.Root;
/** Merge props onto a single child element. The child must forward the supplied props and ref. */
export const Slot = SlotPrimitive.Root;
/** Customize how nested layers handle inert elements, for example an external drag handle. */
export const DismissableLayerProvider = unstable_DismissableLayer.Provider;
/** Position PopoverContent against a different element while retaining the original trigger. */
export const PopoverAnchor = P.Anchor;
/** Group related commands inside MenuContent. Use aria-labelledby to reference a MenuLabel. */
export const MenuGroup = Menu.Group;
/** Coordinate mutually exclusive MenuRadioItem values with value and onValueChange. */
export const MenuRadioGroup = Menu.RadioGroup;

/** Display a non-interactive heading for adjacent menu items. */
export function MenuLabel({
  className,
  ...props
}: ComponentProps<typeof Menu.Label>) {
  return (
    <Menu.Label {...props} className={classes("iris-menu-label", className)} />
  );
}

/** Divide command groups visually inside a Menu. */
export function MenuSeparator({
  className,
  ...props
}: ComponentProps<typeof Menu.Separator>) {
  return (
    <Menu.Separator
      {...props}
      className={classes("iris-menu-separator", className)}
    />
  );
}

/** Select a string value in MenuRadioGroup. Iris displays the current selection. */
export function MenuRadioItem({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof Menu.RadioItem>, "asChild">) {
  return (
    <Menu.RadioItem {...props} className={classes("iris-item", className)}>
      {children}
      <Menu.ItemIndicator asChild>
        <Icon name="check" />
      </Menu.ItemIndicator>
    </Menu.RadioItem>
  );
}

/** Coordinate a supplementary preview for a link. Keep essential information available outside the card. */
export const HoverCard = Hover.Root;
/** Provide the link that opens a HoverCard preview on hover or focus. */
export const HoverCardTrigger = Hover.Trigger;

/** Portal a compact preview near its HoverCardTrigger. */
export function HoverCardContent({
  className,
  size = "small",
  ...props
}: ComponentProps<typeof Hover.Content> & {
  /** Size of the portaled panel. Defaults to small. */
  size?: Size;
}) {
  return (
    <Hover.Portal>
      <Hover.Content
        sideOffset={6}
        collisionPadding={8}
        {...props}
        data-iris-size={size}
        className={classes("iris-popup iris-pane iris-hovercard", className)}
      />
    </Hover.Portal>
  );
}

/** Scroll within a shared outline. Constrain the scrolling dimension and use one Joined or Table child for flush edges. */
export function ScrollArea({
  className,
  children,
  axis = "vertical",
  ...props
}: Omit<ComponentProps<typeof Scroll.Root>, "asChild"> & {
  /** Which scrollbars to enable. Defaults to vertical. */
  axis?: "horizontal" | "vertical" | "both";
}) {
  return (
    <Scroll.Root
      type="auto"
      {...props}
      className={classes("iris-scroll", className)}
    >
      <Scroll.Viewport
        className="iris-viewport"
        data-axis={axis}
        tabIndex={0}
        disableImplicitContentElement
      >
        <Scroll.Content>{children}</Scroll.Content>
      </Scroll.Viewport>
      {(["vertical", "horizontal"] as const).map(
        (orientation) =>
          (axis === "both" || axis === orientation) && (
            <Scroll.Scrollbar
              key={orientation}
              orientation={orientation}
              className="iris-scrollbar"
            >
              <Scroll.Thumb className="iris-scroll-thumb" />
            </Scroll.Scrollbar>
          ),
      )}
      <Scroll.Corner />
    </Scroll.Root>
  );
}

/** Group related actions with arrow-key navigation. Give the toolbar an accessible name. */
export function Toolbar({
  className,
  size,
  ...props
}: ComponentProps<typeof T.Root> & {
  /** Override the inherited control size. */
  size?: Size;
}) {
  return (
    <T.Root
      {...props}
      data-iris-size={size}
      className={classes("iris-joined", className)}
    />
  );
}

/** Invoke a command in a Toolbar while participating in its keyboard navigation. */
export function ToolbarButton({
  className,
  ...props
}: ComponentProps<typeof T.Button>) {
  return (
    <T.Button
      {...props}
      className={classes("iris-cell iris-button", className)}
    />
  );
}

/** Navigate to an href from the Toolbar with the same keyboard behavior as neighboring actions. */
export function ToolbarLink({
  className,
  ...props
}: ComponentProps<typeof T.Link>) {
  return (
    <T.Link
      {...props}
      className={classes("iris-cell iris-button", className)}
    />
  );
}

/** Organize single or multiple pressed choices inside Toolbar. */
export function ToolbarToggleGroup({
  className,
  ...props
}: ComponentProps<typeof T.ToggleGroup>) {
  return (
    <T.ToggleGroup {...props} className={classes("iris-joined", className)} />
  );
}

/** Represent one string value in ToolbarToggleGroup. */
export function ToolbarToggleItem({
  className,
  ...props
}: ComponentProps<typeof T.ToggleItem>) {
  return (
    <T.ToggleItem
      {...props}
      className={classes("iris-cell iris-button", className)}
    />
  );
}

/** Render a standalone vertical panel of actions with arrow-key navigation. Use Menu for a popup. */
export function ActionList({
  className,
  size = "small",
  ...props
}: ComponentProps<typeof T.Root> & {
  /** Control scale. Defaults to small. */
  size?: Size;
}) {
  return (
    <T.Root
      orientation="vertical"
      {...props}
      data-iris-size={size}
      className={classes("iris-popup iris-pane iris-actions", className)}
    />
  );
}

/** Invoke a button action inside ActionList with onClick. */
export function ActionItem({
  className,
  ...props
}: ComponentProps<typeof T.Button>) {
  return (
    <T.Button
      {...props}
      className={classes("iris-plain iris-item", className)}
    />
  );
}

/** Join persistent top-level menu triggers with horizontal keyboard navigation. */
export function MenuBar({
  className,
  size = "small",
  ...props
}: ComponentProps<typeof M.Root> & {
  /** Control scale. Defaults to small. */
  size?: Size;
}) {
  return (
    <M.Root
      {...props}
      data-iris-size={size}
      className={classes("iris-joined", className)}
    />
  );
}
/** Pair one MenuBarTrigger with its MenuBarContent inside a MenuBar. */
export const MenuBarMenu = M.Menu;

/** Open one menu in a MenuBar. Supply its visible title. */
export function MenuBarTrigger({
  className,
  ...props
}: ComponentProps<typeof M.Trigger>) {
  return (
    <M.Trigger
      {...props}
      className={classes("iris-cell iris-button", className)}
    />
  );
}

/** Portal the commands for one MenuBarMenu below its trigger. */
export function MenuBarContent({
  size = "small",
  className,
  ...props
}: ComponentProps<typeof M.Content> & {
  /** Size of the portaled panel. Defaults to small. */
  size?: Size;
}) {
  return (
    <M.Portal>
      <M.Content
        collisionPadding={8}
        align="start"
        sideOffset={4}
        {...props}
        data-iris-size={size}
        className={classes("iris-popup iris-menu", className)}
      />
    </M.Portal>
  );
}

/** Invoke a MenuBar command with onSelect. */
export function MenuBarItem({
  className,
  ...props
}: ComponentProps<typeof M.Item>) {
  return <M.Item {...props} className={classes("iris-item", className)} />;
}

/** Coordinate persistent site navigation links and optional expandable link groups. */
export const NavigationMenu = Nav.Root;

/** Arrange NavigationItem children inside NavigationMenu. */
export function NavigationList({
  className,
  ...props
}: ComponentProps<typeof Nav.List>) {
  return (
    <Nav.List
      {...props}
      className={classes("iris-joined iris-nav-list", className)}
    />
  );
}

/** Wrap one direct link or a trigger and content pair in NavigationList. */
export function NavigationItem({
  className,
  ...props
}: ComponentProps<typeof Nav.Item>) {
  return (
    <Nav.Item {...props} className={classes("iris-nav-item", className)} />
  );
}

/** Expand a group of destination links in a NavigationItem. */
export function NavigationTrigger({
  className,
  ...props
}: ComponentProps<typeof Nav.Trigger>) {
  return (
    <Nav.Trigger
      {...props}
      className={classes("iris-cell iris-button", className)}
    />
  );
}

/** Navigate to an href within NavigationMenu. Use active for the current destination. */
export function NavigationLink({
  className,
  ...props
}: ComponentProps<typeof Nav.Link>) {
  return (
    <Nav.Link {...props} className={classes("iris-nav-link", className)} />
  );
}

/** Contain a group of links opened by the NavigationTrigger in the same item. */
export function NavigationContent({
  className,
  size = "small",
  ...props
}: ComponentProps<typeof Nav.Content> & {
  /** Size of the navigation panel. Defaults to small. */
  size?: Size;
}) {
  return (
    <Nav.Content
      {...props}
      data-iris-size={size}
      className={classes("iris-popup iris-pane iris-nav-content", className)}
    />
  );
}

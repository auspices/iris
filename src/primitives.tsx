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

export const AccessibleIcon = Accessible.Root;
export const VisuallyHidden = Hidden.Root;
export const DirectionProvider: typeof Direction.Provider = Direction.Provider;
export const Portal = PortalPrimitive.Root;
export const Slot = SlotPrimitive.Root;
export const DismissableLayerProvider = unstable_DismissableLayer.Provider;
export const PopoverAnchor = P.Anchor;
export const MenuGroup = Menu.Group;
export const MenuRadioGroup = Menu.RadioGroup;

export function MenuLabel({
  className,
  ...props
}: ComponentProps<typeof Menu.Label>) {
  return (
    <Menu.Label {...props} className={classes("iris-menu-label", className)} />
  );
}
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

export const HoverCard = Hover.Root;
export const HoverCardTrigger = Hover.Trigger;
export function HoverCardContent({
  className,
  size = "small",
  ...props
}: ComponentProps<typeof Hover.Content> & { size?: Size }) {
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

export function ScrollArea({
  className,
  children,
  axis = "vertical",
  ...props
}: Omit<ComponentProps<typeof Scroll.Root>, "asChild"> & {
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

export function Toolbar({
  className,
  size,
  ...props
}: ComponentProps<typeof T.Root> & { size?: Size }) {
  return (
    <T.Root
      {...props}
      data-iris-size={size}
      className={classes("iris-joined", className)}
    />
  );
}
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
export function ToolbarToggleGroup({
  className,
  ...props
}: ComponentProps<typeof T.ToggleGroup>) {
  return (
    <T.ToggleGroup {...props} className={classes("iris-joined", className)} />
  );
}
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

export function ActionList({
  className,
  size = "small",
  ...props
}: ComponentProps<typeof T.Root> & { size?: Size }) {
  return (
    <T.Root
      orientation="vertical"
      {...props}
      data-iris-size={size}
      className={classes("iris-popup iris-pane iris-actions", className)}
    />
  );
}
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

export function MenuBar({
  className,
  size = "small",
  ...props
}: ComponentProps<typeof M.Root> & { size?: Size }) {
  return (
    <M.Root
      {...props}
      data-iris-size={size}
      className={classes("iris-joined", className)}
    />
  );
}
export const MenuBarMenu = M.Menu;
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
export function MenuBarContent({
  size = "small",
  className,
  ...props
}: ComponentProps<typeof M.Content> & { size?: Size }) {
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
export function MenuBarItem({
  className,
  ...props
}: ComponentProps<typeof M.Item>) {
  return <M.Item {...props} className={classes("iris-item", className)} />;
}

export const NavigationMenu = Nav.Root;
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
export function NavigationItem({
  className,
  ...props
}: ComponentProps<typeof Nav.Item>) {
  return (
    <Nav.Item {...props} className={classes("iris-nav-item", className)} />
  );
}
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
export function NavigationLink({
  className,
  ...props
}: ComponentProps<typeof Nav.Link>) {
  return (
    <Nav.Link {...props} className={classes("iris-nav-link", className)} />
  );
}
export function NavigationContent({
  className,
  size = "small",
  ...props
}: ComponentProps<typeof Nav.Content> & { size?: Size }) {
  return (
    <Nav.Content
      {...props}
      data-iris-size={size}
      className={classes("iris-popup iris-pane iris-nav-content", className)}
    />
  );
}

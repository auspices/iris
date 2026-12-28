"use client";

import type { ComponentProps, ReactElement, ReactNode } from "react";
import {
  Toast as Notification,
  Dialog as D,
  AlertDialog as Alert,
  DropdownMenu as MenuPrimitive,
  Popover as P,
  Tooltip as Tip,
  ContextMenu as Context,
} from "radix-ui";
import { classes, type Size } from "./internal.js";
import { Icon } from "./content.js";

export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export const DialogClose = D.Close;
export function DialogTitle({
  className,
  ...props
}: ComponentProps<typeof D.Title>) {
  return (
    <D.Title
      {...props}
      className={classes("iris-cell iris-title", className)}
    />
  );
}
export function DialogDescription({
  className,
  ...props
}: ComponentProps<typeof D.Description>) {
  return (
    <D.Description
      {...props}
      className={classes("iris-cell iris-description", className)}
    />
  );
}
export function DialogContent({
  size,
  className,
  ...props
}: ComponentProps<typeof D.Content> & { size?: Size }) {
  return (
    <D.Portal>
      <D.Overlay className="iris-overlay" />
      <D.Content
        data-iris-size={size}
        data-direction="vertical"
        {...props}
        className={classes("iris-dialog iris-joined", className)}
      />
    </D.Portal>
  );
}

export type ConfirmDialogProps = ComponentProps<typeof Alert.Root> & {
  trigger: ReactElement;
  title: ReactNode;
  description: ReactNode;
  confirmLabel: ReactNode;
  cancelLabel?: ReactNode;
  onConfirm: ComponentProps<typeof Alert.Action>["onClick"];
};
export function ConfirmDialog({
  trigger,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  onConfirm,
  ...props
}: ConfirmDialogProps) {
  return (
    <Alert.Root {...props}>
      <Alert.Trigger asChild>{trigger}</Alert.Trigger>
      <Alert.Portal>
        <Alert.Overlay className="iris-overlay" />
        <Alert.Content
          className="iris-dialog iris-joined"
          data-direction="vertical"
        >
          <Alert.Title className="iris-cell iris-title">{title}</Alert.Title>
          <Alert.Description className="iris-cell iris-description">
            {description}
          </Alert.Description>
          <div className="iris-joined" data-equal="true">
            <Alert.Cancel className="iris-cell iris-button">
              {cancelLabel}
            </Alert.Cancel>
            <Alert.Action className="iris-cell iris-button" onClick={onConfirm}>
              {confirmLabel}
            </Alert.Action>
          </div>
        </Alert.Content>
      </Alert.Portal>
    </Alert.Root>
  );
}

export const Menu = MenuPrimitive.Root;
export const MenuTrigger = MenuPrimitive.Trigger;
export function MenuContent({
  size = "small",
  className,
  ...props
}: ComponentProps<typeof MenuPrimitive.Content> & { size?: Size }) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Content
        data-iris-size={size}
        align="start"
        sideOffset={4}
        collisionPadding={8}
        {...props}
        className={classes("iris-popup iris-menu", className)}
      />
    </MenuPrimitive.Portal>
  );
}
export function MenuItem({
  className,
  ...props
}: ComponentProps<typeof MenuPrimitive.Item>) {
  return (
    <MenuPrimitive.Item
      {...props}
      className={classes("iris-item", className)}
    />
  );
}
export function MenuCheckboxItem({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof MenuPrimitive.CheckboxItem>, "asChild">) {
  return (
    <MenuPrimitive.CheckboxItem
      {...props}
      className={classes("iris-item", className)}
    >
      {children}
      <MenuPrimitive.ItemIndicator asChild>
        <Icon name={props.checked === "indeterminate" ? "minus" : "check"} />
      </MenuPrimitive.ItemIndicator>
    </MenuPrimitive.CheckboxItem>
  );
}
export const Submenu = MenuPrimitive.Sub;
export function SubmenuTrigger({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof MenuPrimitive.SubTrigger>, "asChild">) {
  return (
    <MenuPrimitive.SubTrigger
      {...props}
      className={classes("iris-item", className)}
    >
      {children}
      <Icon name="right" />
    </MenuPrimitive.SubTrigger>
  );
}
export function SubmenuContent({
  size = "small",
  className,
  ...props
}: ComponentProps<typeof MenuPrimitive.SubContent> & { size?: Size }) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.SubContent
        data-iris-size={size}
        sideOffset={4}
        collisionPadding={8}
        {...props}
        className={classes("iris-popup iris-menu", className)}
      />
    </MenuPrimitive.Portal>
  );
}

export const ContextMenu = Context.Root;
export const ContextMenuTrigger = Context.Trigger;
export function ContextMenuContent({
  size = "small",
  className,
  ...props
}: ComponentProps<typeof Context.Content> & { size?: Size }) {
  return (
    <Context.Portal>
      <Context.Content
        data-iris-size={size}
        collisionPadding={8}
        {...props}
        className={classes("iris-popup iris-menu", className)}
      />
    </Context.Portal>
  );
}
export function ContextMenuItem({
  className,
  ...props
}: ComponentProps<typeof Context.Item>) {
  return (
    <Context.Item {...props} className={classes("iris-item", className)} />
  );
}

export const Popover = P.Root;
export const PopoverTrigger = P.Trigger;
export const PopoverClose = P.Close;
export function PopoverContent({
  size = "small",
  className,
  ...props
}: ComponentProps<typeof P.Content> & { size?: Size }) {
  return (
    <P.Portal>
      <P.Content
        data-iris-size={size}
        align="start"
        sideOffset={6}
        collisionPadding={8}
        {...props}
        className={classes("iris-popup iris-pane iris-popover", className)}
      />
    </P.Portal>
  );
}

export function Tooltip({
  children,
  content,
  side = "top",
  ...props
}: Omit<ComponentProps<typeof Tip.Root>, "children"> & {
  children: ReactElement;
  content: ReactNode;
  side?: ComponentProps<typeof Tip.Content>["side"];
}) {
  return (
    <Tip.Provider>
      <Tip.Root delayDuration={350} {...props}>
        <Tip.Trigger asChild>{children}</Tip.Trigger>
        <Tip.Portal>
          <Tip.Content
            side={side}
            sideOffset={6}
            collisionPadding={8}
            className="iris-popup iris-tooltip"
          >
            {content}
          </Tip.Content>
        </Tip.Portal>
      </Tip.Root>
    </Tip.Provider>
  );
}

export const ToastProvider = Notification.Provider;
export const ToastTitle = Notification.Title;
export const ToastDescription = Notification.Description;
export const ToastClose = Notification.Close;
export const ToastAction = Notification.Action;

export function Toast({
  size = "xsmall",
  className,
  ...props
}: ComponentProps<typeof Notification.Root> & { size?: Size }) {
  return (
    <Notification.Root
      data-iris-size={size}
      {...props}
      className={classes("iris-toast", className)}
    />
  );
}
export function ToastViewport({
  className,
  ...props
}: ComponentProps<typeof Notification.Viewport>) {
  return (
    <Notification.Viewport
      {...props}
      className={classes("iris-toasts", className)}
    />
  );
}

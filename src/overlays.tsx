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

/** Control a modal with open and onOpenChange or let DialogTrigger manage it. Include a named DialogContent. */
export const Dialog = D.Root;
/** Open a Dialog and receive focus on close. Use asChild around one Button. */
export const DialogTrigger = D.Trigger;
/** Close the surrounding Dialog. Use asChild around a single cancel or close button. */
export const DialogClose = D.Close;

/** Give the Dialog an accessible name in its first outlined row. */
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

/** Associate supporting text with a Dialog in an outlined row. */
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

/** Portal the modal and join its children vertically. Include a DialogTitle and group adjacent actions with Joined. */
export function DialogContent({
  size,
  className,
  ...props
}: ComponentProps<typeof D.Content> & {
  /** Override the inherited control size. */
  size?: Size;
}) {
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
  /** One element that forwards trigger props and a ref. */
  trigger: ReactElement;
  /** Accessible title of the confirmation dialog. */
  title: ReactNode;
  /** Explain the consequence of confirming. */
  description: ReactNode;
  /** Visible action text, for example Delete. */
  confirmLabel: ReactNode;
  /** Text for the escape action. Defaults to Cancel. */
  cancelLabel?: ReactNode;
  /** Runs only for confirmation. Prevent the event to keep the dialog open. */
  onConfirm: ComponentProps<typeof Alert.Action>["onClick"];
};

/** Ask for confirmation before a consequential action. Includes an alert dialog, cancel control and focus restoration. */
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

/** Coordinate a button-triggered menu of commands. Pair MenuTrigger with MenuContent. */
export const Menu = MenuPrimitive.Root;
/** Open MenuContent. Use asChild around an existing Button or IconButton. */
export const MenuTrigger = MenuPrimitive.Trigger;

/** Portal a compact menu aligned to its trigger. Place MenuItem and related parts inside. */
export function MenuContent({
  size = "small",
  className,
  ...props
}: ComponentProps<typeof MenuPrimitive.Content> & {
  /** Size of the portaled panel. Defaults to small. */
  size?: Size;
}) {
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

/** Run a command with onSelect for pointer and keyboard input. Prevent the select event to keep the menu open. */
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

/** Toggle an independent menu option with checked and onCheckedChange. Supports indeterminate state. */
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
/** Nest another level of commands inside MenuContent with SubmenuTrigger and SubmenuContent. */
export const Submenu = MenuPrimitive.Sub;

/** Open the nested commands. Iris includes the directional indicator. */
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

/** Portal nested menu items beside their SubmenuTrigger. */
export function SubmenuContent({
  size = "small",
  className,
  ...props
}: ComponentProps<typeof MenuPrimitive.SubContent> & {
  /** Size of the portaled panel. Defaults to small. */
  size?: Size;
}) {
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

/** Coordinate commands opened on the target by context click or keyboard invocation. */
export const ContextMenu = Context.Root;
/** Define the context menu target. Use asChild on a focusable element for keyboard access. */
export const ContextMenuTrigger = Context.Trigger;

/** Portal the commands for a ContextMenu at the invocation point. */
export function ContextMenuContent({
  size = "small",
  className,
  ...props
}: ComponentProps<typeof Context.Content> & {
  /** Size of the portaled panel. Defaults to small. */
  size?: Size;
}) {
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

/** Run a context command with onSelect. Use disabled for unavailable commands. */
export function ContextMenuItem({
  className,
  ...props
}: ComponentProps<typeof Context.Item>) {
  return (
    <Context.Item {...props} className={classes("iris-item", className)} />
  );
}

/** Coordinate a non-modal interactive panel with PopoverTrigger and PopoverContent. */
export const Popover = P.Root;
/** Toggle a Popover. Use asChild to reuse an existing control and preserve focus behavior. */
export const PopoverTrigger = P.Trigger;
/** Dismiss a Popover from inside its content. Use asChild with an existing action. */
export const PopoverClose = P.Close;

/** Portal an interactive panel aligned to the trigger or PopoverAnchor. Provide an accessible name. */
export function PopoverContent({
  size = "small",
  className,
  ...props
}: ComponentProps<typeof P.Content> & {
  /** Size of the portaled panel. Defaults to small. */
  size?: Size;
}) {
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

/** Describe one focusable child on hover or focus. Use Popover for interactive content. */
export function Tooltip({
  children,
  content,
  side = "top",
  ...props
}: Omit<ComponentProps<typeof Tip.Root>, "children"> & {
  /** One focusable element that accepts trigger props and a ref. */
  children: ReactElement;
  /** Short, non-interactive description. */
  content: ReactNode;
  /** Preferred side before collision handling. Defaults to top. */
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

/** Configure low-level Toast components and their viewport. Use Toaster for the managed queue. */
export const ToastProvider = Notification.Provider;
/** Supply the short summary announced for a low-level Toast. */
export const ToastTitle = Notification.Title;
/** Add supporting detail to a Toast after its title. */
export const ToastDescription = Notification.Description;
/** Dismiss the containing Toast. Give an icon-only control an accessible name. */
export const ToastClose = Notification.Close;
/** Offer a time-limited action in a Toast. Supply altText describing how to perform it later. */
export const ToastAction = Notification.Action;

/** Display one notification inside ToastProvider. Include a ToastViewport or use Toaster to manage the queue. */
export function Toast({
  size = "xsmall",
  className,
  ...props
}: ComponentProps<typeof Notification.Root> & {
  /** Notification scale. Defaults to xsmall. */
  size?: Size;
}) {
  return (
    <Notification.Root
      data-iris-size={size}
      {...props}
      className={classes("iris-toast", className)}
    />
  );
}

/** Position low-level toasts and provide the keyboard destination. The default hotkey is F8. */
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

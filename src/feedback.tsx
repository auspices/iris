"use client";
import { useState, type ComponentProps } from "react";
import { PlainButton, Icon } from "./content.js";
import { Notice } from "./base.js";
import { ToggleGroup, ToggleItem } from "./controls.js";
import { classes, type Size } from "./internal.js";

/** Show a high-contrast announcement with an optional built-in dismiss action. */
export function Banner({
  children,
  className,
  dismissible = true,
  onDismiss,
  ...props
}: ComponentProps<typeof Notice> & {
  /** Show the built-in close control. Defaults to true. */
  dismissible?: boolean;
  /** Called when the user dismisses the banner. */
  onDismiss?: () => void;
}) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <Notice {...props} className={classes("iris-banner", className)}>
      <span>{children}</span>
      {dismissible && (
        <PlainButton
          aria-label="Dismiss"
          onClick={() => {
            setVisible(false);
            onDismiss?.();
          }}
        >
          <Icon name="close" />
        </PlainButton>
      )}
    </Notice>
  );
}

export type Theme = "light" | "dark" | "system";

/** Choose light, system or dark. The host applies the selected theme and persists the preference. */
export function ThemeSwitch({
  value,
  onValueChange,
  size = "small",
}: {
  /** Current host preference, including system for automatic colors. */
  value: Theme;
  /** Apply the selected theme in the host. Remove data-iris-theme for system. */
  onValueChange: (value: Theme) => void;
  /** Size of the theme controls. Defaults to small. */
  size?: Size;
}) {
  return (
    <ToggleGroup
      type="single"
      aria-label="Theme"
      size={size}
      value={value}
      onValueChange={(v) => {
        if (v === "light" || v === "dark" || v === "system") onValueChange(v);
      }}
    >
      <ToggleItem value="light">Light</ToggleItem>
      <ToggleItem value="system">System</ToggleItem>
      <ToggleItem value="dark">Dark</ToggleItem>
    </ToggleGroup>
  );
}

"use client";
import { useState, type ComponentProps } from "react";
import { PlainButton, Icon } from "./content.js";
import { Notice } from "./base.js";
import { ToggleGroup, ToggleItem } from "./controls.js";
import { classes, type Size } from "./internal.js";

export function Banner({
  children,
  className,
  dismissible = true,
  onDismiss,
  ...props
}: ComponentProps<typeof Notice> & {
  dismissible?: boolean;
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
export function ThemeSwitch({
  value,
  onValueChange,
  size = "small",
}: {
  value: Theme;
  onValueChange: (value: Theme) => void;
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

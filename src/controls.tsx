"use client";

import type { ComponentProps, ReactNode } from "react";
import {
  Checkbox as Check,
  Switch as SwitchPrimitive,
  RadioGroup as Radio,
  Slider as Range,
  Select as List,
  Toggle as Press,
  ToggleGroup as Group,
} from "radix-ui";
import { classes, type Size } from "./internal.js";
import { Icon } from "./content.js";

export function Checkbox({
  size,
  className,
  ...props
}: Omit<ComponentProps<typeof Check.Root>, "children" | "asChild"> & {
  size?: Size;
}) {
  return (
    <Check.Root
      data-iris-size={size}
      {...props}
      className={classes("iris-checkbox", className)}
    >
      <Check.Indicator className="iris-check">
        <Icon name="check" strokeWidth={2} />
        <Icon name="minus" strokeWidth={2} />
      </Check.Indicator>
    </Check.Root>
  );
}

export function Switch({
  size,
  className,
  ...props
}: Omit<ComponentProps<typeof SwitchPrimitive.Root>, "children" | "asChild"> & {
  size?: Size;
}) {
  return (
    <SwitchPrimitive.Root
      data-iris-size={size}
      {...props}
      className={classes("iris-switch", className)}
    >
      <SwitchPrimitive.Thumb className="iris-switch-thumb" />
    </SwitchPrimitive.Root>
  );
}

export const RadioGroup = Radio.Root;
export function RadioButton({
  size,
  className,
  ...props
}: Omit<ComponentProps<typeof Radio.Item>, "children" | "asChild"> & {
  size?: Size;
}) {
  return (
    <Radio.Item
      data-iris-size={size}
      {...props}
      className={classes("iris-radio", className)}
    >
      <Radio.Indicator className="iris-dot" />
    </Radio.Item>
  );
}

export type SliderProps = Omit<
  ComponentProps<typeof Range.Root>,
  "children" | "asChild"
> & { label: string; size?: Size; readout?: ReactNode };
export function Slider({
  label,
  readout,
  size,
  className,
  ...props
}: SliderProps) {
  const values = props.value ?? props.defaultValue ?? [props.min ?? 0];
  return (
    <Range.Root
      thumbAlignment="center"
      data-iris-size={size}
      {...props}
      className={classes("iris-slider", className)}
    >
      <Range.Track className="iris-track">
        <Range.Range className="iris-range" />
      </Range.Track>
      {readout != null && (
        <span aria-hidden="true" className="iris-readout">
          <span>{label}</span>
          <span>{readout}</span>
        </span>
      )}
      {values.map((_, i) => (
        <Range.Thumb
          key={i}
          className="iris-thumb"
          aria-label={values.length === 1 ? label : label + " " + (i + 1)}
        />
      ))}
    </Range.Root>
  );
}

export function Toggle({
  size,
  className,
  ...props
}: ComponentProps<typeof Press.Root> & { size?: Size }) {
  return (
    <Press.Root
      {...props}
      data-iris-size={size}
      className={classes("iris-cell iris-button", className)}
    />
  );
}

export function ToggleGroup({
  size,
  className,
  orientation = "horizontal",
  ...props
}: ComponentProps<typeof Group.Root> & { size?: Size }) {
  return (
    <Group.Root
      {...props}
      data-iris-size={size}
      orientation={orientation}
      data-direction={orientation}
      className={classes("iris-joined", className)}
    />
  );
}

export function ToggleItem({
  size,
  className,
  ...props
}: ComponentProps<typeof Group.Item> & { size?: Size }) {
  return (
    <Group.Item
      {...props}
      data-iris-size={size}
      className={classes("iris-cell iris-button", className)}
    />
  );
}

export type SelectOption = { label: string; value: string; disabled?: boolean };
export type SelectProps = Omit<ComponentProps<typeof List.Root>, "children"> & {
  options: readonly SelectOption[];
  placeholder?: ReactNode;
  size?: Size;
  id?: string;
  className?: string;
  ref?: ComponentProps<typeof List.Trigger>["ref"];
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: ComponentProps<typeof List.Trigger>["aria-invalid"];
};

export function Select({
  options,
  placeholder,
  size,
  id,
  ref,
  className,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  ...props
}: SelectProps) {
  return (
    <List.Root {...props}>
      <List.Trigger
        id={id}
        ref={ref}
        aria-label={label}
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        aria-invalid={invalid}
        data-iris-size={size}
        className={classes("iris-cell iris-button iris-select", className)}
      >
        <List.Value placeholder={placeholder} />
        <Icon name="down" className="iris-chevron" />
      </List.Trigger>
      <List.Portal>
        <List.Content
          position="popper"
          sideOffset={4}
          collisionPadding={8}
          className="iris-popup iris-options"
          data-iris-size={size ?? "small"}
        >
          <List.Viewport>
            {options.map(({ value, label, disabled }) => (
              <List.Item
                className="iris-item"
                key={value}
                value={value}
                disabled={disabled}
              >
                <List.ItemText>{label}</List.ItemText>
                <List.ItemIndicator asChild>
                  <Icon name="check" />
                </List.ItemIndicator>
              </List.Item>
            ))}
          </List.Viewport>
        </List.Content>
      </List.Portal>
    </List.Root>
  );
}

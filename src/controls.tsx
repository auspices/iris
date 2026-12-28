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

/** Select independently. checked accepts true, false or "indeterminate" for partial selection. Use onCheckedChange. */
export function Checkbox({
  size,
  className,
  ...props
}: Omit<ComponentProps<typeof Check.Root>, "children" | "asChild"> & {
  /** Override the inherited control size. */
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

/** Toggle a binary setting using checked and onCheckedChange. Associate a visible label with the switch. */
export function Switch({
  size,
  className,
  ...props
}: Omit<ComponentProps<typeof SwitchPrimitive.Root>, "children" | "asChild"> & {
  /** Override the inherited control size. */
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

/** Group mutually exclusive RadioButton values. Give the group an accessible name and use name for submission. */
export const RadioGroup = Radio.Root;

/** Choose one string value inside RadioGroup. Wrap in a label to make the caption clickable. */
export function RadioButton({
  size,
  className,
  ...props
}: Omit<ComponentProps<typeof Radio.Item>, "children" | "asChild"> & {
  /** Override the inherited control size. */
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
> & {
  /** Accessible name for each thumb. Range thumbs get numbered suffixes. */
  label: string;
  /** Scale of the track and text. */
  size?: Size;
  /** Optional visible value. Supplying it also displays the label. */
  readout?: ReactNode;
};

/** Fill the track edge to edge. Supply a number array for value or defaultValue, with two entries for a range. */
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

/** Toggle a persistent pressed state with pressed and onPressedChange. Use Button for a momentary action. */
export function Toggle({
  size,
  className,
  ...props
}: ComponentProps<typeof Press.Root> & {
  /** Override the inherited control size. */
  size?: Size;
}) {
  return (
    <Press.Root
      {...props}
      data-iris-size={size}
      className={classes("iris-cell iris-button", className)}
    />
  );
}

/** Join ToggleItem controls. Use type="single" for a string or type="multiple" for an array of values. */
export function ToggleGroup({
  size,
  className,
  orientation = "horizontal",
  ...props
}: ComponentProps<typeof Group.Root> & {
  /** Override the inherited control size. */
  size?: Size;
}) {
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

/** Identify a choice inside ToggleGroup by a stable string value. The parent manages selection. */
export function ToggleItem({
  size,
  className,
  ...props
}: ComponentProps<typeof Group.Item> & {
  /** Override the inherited control size. */
  size?: Size;
}) {
  return (
    <Group.Item
      {...props}
      data-iris-size={size}
      className={classes("iris-cell iris-button", className)}
    />
  );
}

export type SelectOption = {
  /** Visible option text. */
  label: string;
  /** Unique value used in state and form submission. */
  value: string;
  /** Keep the option visible but prevent selection. */
  disabled?: boolean;
};
export type SelectProps = Omit<ComponentProps<typeof List.Root>, "children"> & {
  /** One entry per selectable value. Use stable, nonempty, unique strings. */
  options: readonly SelectOption[];
  /** Shown while the value is empty. Supply a separate accessible label. */
  placeholder?: ReactNode;
  /** Scale for both trigger and popup. When omitted, the trigger inherits and the popup uses small. */
  size?: Size;
  /** Trigger id for an external Label. */
  id?: string;
  /** Applied to the trigger button. */
  className?: string;
  /** Ref to the trigger button. */
  ref?: ComponentProps<typeof List.Trigger>["ref"];
  /** Name the trigger when there is no visible label. */
  "aria-label"?: string;
  /** IDs of elements naming the trigger. */
  "aria-labelledby"?: string;
  /** IDs of hints and errors associated with the trigger. */
  "aria-describedby"?: string;
  /** Expose validation state on the trigger. */
  "aria-invalid"?: ComponentProps<typeof List.Trigger>["aria-invalid"];
};

/** Choose a single nonempty string. Pair value with onValueChange or use defaultValue. The popup is portaled. */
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

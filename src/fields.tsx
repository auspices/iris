"use client";
import {
  useId,
  useRef,
  useState,
  useImperativeHandle,
  type ComponentProps,
} from "react";
import {
  Form as F,
  unstable_OneTimePasswordField as OTP,
  unstable_PasswordToggleField as Password,
} from "radix-ui";
import { Button, Input, Joined, type InputProps } from "./base.js";
import { Icon, PlainButton } from "./content.js";
import {
  Menu,
  MenuContent,
  MenuTrigger,
  MenuCheckboxItem,
} from "./overlays.js";
import { type SelectOption } from "./controls.js";
import { classes, type Size } from "./internal.js";

export const Form = F.Root;
export const FormField = F.Field;
export const FormControl = F.Control;
export const FormSubmit = F.Submit;
export const FormValidityState = F.ValidityState;
export function FormLabel({
  className,
  ...props
}: ComponentProps<typeof F.Label>) {
  return (
    <F.Label
      {...props}
      className={classes("iris-cell iris-label", className)}
    />
  );
}
export function FormMessage({
  className,
  ...props
}: ComponentProps<typeof F.Message>) {
  return (
    <F.Message {...props} className={classes("iris-validation", className)} />
  );
}

export function ClearableInput({
  ref,
  value,
  defaultValue = "",
  onValueChange,
  onClear,
  size,
  ...props
}: Omit<InputProps, "value" | "defaultValue" | "type"> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onClear?: () => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => input.current!, []);
  const [draft, setDraft] = useState(defaultValue);
  const text = value ?? draft;
  function change(next: string) {
    if (value === undefined) setDraft(next);
    onValueChange?.(next);
  }
  return (
    <div data-iris-size={size} className="iris-clearable">
      <Input
        {...props}
        value={text}
        ref={input}
        onChange={(e) => {
          props.onChange?.(e);
          change(e.currentTarget.value);
        }}
      />
      {text && !props.readOnly && (
        <PlainButton
          className="iris-clear"
          aria-label="Clear"
          disabled={props.disabled}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            change("");
            onClear?.();
            input.current?.focus();
          }}
        />
      )}
    </div>
  );
}

export function PasswordInput({
  size,
  className,
  ...props
}: Omit<ComponentProps<typeof Password.Input>, "size"> & { size?: Size }) {
  return (
    <Password.Root>
      <Joined size={size}>
        <Password.Input
          {...props}
          className={classes("iris-cell iris-input", className)}
        />
        <Password.Toggle className="iris-cell iris-button">
          <Password.Slot visible="Hide" hidden="Show" />
        </Password.Toggle>
      </Joined>
    </Password.Root>
  );
}

export function CodeInput({
  length = 6,
  size,
  className,
  ...props
}: Omit<ComponentProps<typeof OTP.Root>, "children" | "asChild"> & {
  length?: number;
  size?: Size;
}) {
  return (
    <OTP.Root
      {...props}
      data-iris-size={size}
      className={classes("iris-joined iris-otp", className)}
    >
      {Array.from({ length }, (_, i) => (
        <OTP.Input
          key={i}
          aria-label={"Character " + (i + 1) + " of " + length}
          className="iris-cell iris-input"
        />
      ))}
      <OTP.HiddenInput />
    </OTP.Root>
  );
}

export function MultiSelect({
  options,
  label,
  value,
  defaultValue = [],
  onValueChange,
  name,
  size,
  disabled,
}: {
  options: readonly SelectOption[];
  label: string;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  name?: string;
  size?: Size;
  disabled?: boolean;
}) {
  const [selection, setSelection] = useState(defaultValue);
  const selected = value ?? selection;
  return (
    <Menu>
      <MenuTrigger asChild>
        <Button size={size} disabled={disabled}>
          {label} ({selected.length})
          <Icon name="down" className="iris-chevron" />
        </Button>
      </MenuTrigger>
      <MenuContent size={size}>
        {options.map((option) => (
          <MenuCheckboxItem
            key={option.value}
            checked={selected.includes(option.value)}
            disabled={option.disabled}
            onSelect={(e) => e.preventDefault()}
            onCheckedChange={(checked) => {
              const next = checked
                ? [...selected, option.value]
                : selected.filter((v) => v !== option.value);
              if (value === undefined) setSelection(next);
              onValueChange?.(next);
            }}
          >
            {option.label}
          </MenuCheckboxItem>
        ))}
      </MenuContent>
      {name &&
        selected.map((v) => (
          <input
            key={v}
            type="hidden"
            disabled={disabled}
            name={name}
            value={v}
          />
        ))}
    </Menu>
  );
}

export type KeyValuePair = { id: string; key: string; value: string };
export function KeyValueRow({
  keyInput,
  valueInput,
  size,
}: {
  keyInput: InputProps;
  valueInput: InputProps;
  size?: Size;
}) {
  return (
    <Joined size={size} className="iris-kv">
      <Input aria-label="Key" placeholder="Key" {...keyInput} />
      <Input aria-label="Value" placeholder="Value" {...valueInput} />
    </Joined>
  );
}

export function KeyValueEditor({
  value,
  defaultValue = [],
  onValueChange,
  size,
  name,
}: {
  value?: readonly KeyValuePair[];
  defaultValue?: readonly KeyValuePair[];
  onValueChange?: (rows: KeyValuePair[]) => void;
  size?: Size;
  name?: string;
}) {
  const [draft, setDraft] = useState(defaultValue);
  const rows = value ?? draft;
  const prefix = useId();
  const nextId = useRef(0);
  const pendingFocus = useRef<string | null>(null);
  const [newKey, setNewKey] = useState("");
  const canAdd = !!newKey.trim() && !rows.some((row) => row.key === newKey);
  function keyProps(key: string, id?: string): InputProps {
    const duplicate =
      !!key && rows.some((row) => row.id !== id && row.key === key);
    const message = duplicate ? "Keys must be unique." : "";
    return {
      autoComplete: "off",
      value: key,
      "aria-invalid": duplicate,
      title: message || undefined,
      ref: (el) => el?.setCustomValidity(message),
    };
  }
  function change(next: KeyValuePair[]) {
    if (value === undefined) setDraft(next);
    onValueChange?.(next);
  }
  function add() {
    if (!canAdd) return;
    const id = prefix + "-" + ++nextId.current;
    pendingFocus.current = id;
    setNewKey("");
    change([...rows, { id, key: newKey, value: "" }]);
  }
  return (
    <Joined direction="vertical" size={size}>
      {rows.map((row, index) => {
        function remove() {
          change(rows.filter((item) => item.id !== row.id));
        }
        function update(input: "key" | "value", text: string) {
          change(
            rows.map((item) =>
              item.id === row.id ? { ...item, [input]: text } : item,
            ),
          );
        }
        return (
          <div key={row.id} className="iris-kv-entry">
            <KeyValueRow
              keyInput={{
                ...keyProps(row.key, row.id),
                "aria-label": "Key " + (index + 1),
                placeholder: "name",
                name: name && name + "[" + index + "][key]",
                required: true,
                onChange: (e) =>
                  e.target.value ? update("key", e.target.value) : remove(),
              }}
              valueInput={{
                ref: (el) => {
                  if (el && pendingFocus.current === row.id) {
                    pendingFocus.current = null;
                    el.focus();
                  }
                },
                autoComplete: "off",
                placeholder: row.key,
                "aria-label": "Value " + (index + 1),
                name: name && name + "[" + index + "][value]",
                value: row.value,
                onChange: (e) => update("value", e.target.value),
              }}
            />
            <PlainButton
              className="iris-kv-remove"
              aria-label={"Remove " + row.key}
              title={"Remove " + row.key}
              onClick={remove}
            >
              <Icon name="close" />
            </PlainButton>
          </div>
        );
      })}
      <KeyValueRow
        keyInput={{
          ...keyProps(newKey),
          "aria-label": "Add field",
          placeholder: "add field",
          onChange: (e) => setNewKey(e.target.value),
          onBlur: add,
          onKeyDown: (e) => {
            if (e.nativeEvent.isComposing) return;
            if (
              e.key === "Enter" ||
              (e.key === "Tab" && !e.shiftKey && canAdd)
            ) {
              e.preventDefault();
              add();
            }
          },
        }}
        valueInput={{
          "aria-label": "New value",
          placeholder: "",
          readOnly: true,
          tabIndex: -1,
        }}
      />
    </Joined>
  );
}

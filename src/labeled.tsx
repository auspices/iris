import { useId, type ComponentProps, type ReactNode } from "react";
import { Input, Joined, Label, TextArea, type InputProps } from "./base.js";
import { Select, type SelectProps } from "./controls.js";
import type { Size } from "./internal.js";

type Caption = {
  /** Visible label associated with the control. */
  label: ReactNode;
  /** Hint included in the accessible description. */
  description?: ReactNode;
  /** Mark the field invalid and announce this message below the row. */
  error?: ReactNode;
  /** Place the label beside the control (horizontal) or above it (vertical). */
  direction?: "horizontal" | "vertical";
};

type Association = Pick<InputProps, "id" | "aria-describedby" | "aria-invalid">;

function Field({
  label,
  description,
  error,
  direction,
  size,
  control,
  children,
}: Caption & {
  size?: Size;
  control: Association;
  children: (association: Association) => ReactNode;
}) {
  const generated = useId();
  const id = control.id ?? generated;
  const details = [
    control["aria-describedby"],
    description && generated + "-hint",
    error && generated + "-error",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div className="iris-field" data-iris-size={size}>
      <Joined direction={direction}>
        <Label htmlFor={id}>{label}</Label>
        {children({
          id,
          "aria-invalid": error ? true : control["aria-invalid"],
          "aria-describedby": details || undefined,
        })}
      </Joined>
      {description && (
        <div id={generated + "-hint"} className="iris-hint">
          {description}
        </div>
      )}
      {error && (
        <div id={generated + "-error"} role="alert" className="iris-error">
          {error}
        </div>
      )}
    </div>
  );
}

export type TextFieldProps = InputProps & Caption;

/** Join a label and input, generate a matching id and associate hints and errors with the input. */
export function TextField({
  label,
  description,
  error,
  direction = "horizontal",
  size,
  ...props
}: TextFieldProps) {
  return (
    <Field
      label={label}
      description={description}
      error={error}
      direction={direction}
      size={size}
      control={props}
    >
      {(association) => <Input {...props} {...association} />}
    </Field>
  );
}

export type TextAreaFieldProps = ComponentProps<typeof TextArea> & Caption;

/** Label a multiline field above the control. Pass native textarea props, including rows and ref. */
export function TextAreaField({
  label,
  description,
  error,
  direction = "vertical",
  size,
  ...props
}: TextAreaFieldProps) {
  return (
    <Field
      label={label}
      description={description}
      error={error}
      direction={direction}
      size={size}
      control={props}
    >
      {(association) => <TextArea {...props} {...association} />}
    </Field>
  );
}

export type SelectFieldProps = SelectProps & Caption;

/** Join a visible label to a Select trigger. Pass Select options, a string value and onValueChange. */
export function SelectField({
  label,
  description,
  error,
  direction = "horizontal",
  size,
  ...props
}: SelectFieldProps) {
  return (
    <Field
      label={label}
      description={description}
      error={error}
      direction={direction}
      size={size}
      control={props}
    >
      {(association) => <Select {...props} {...association} size={size} />}
    </Field>
  );
}

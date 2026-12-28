import * as Iris from "../../src";

export default { title: "Components/Forms/Inputs", id: "components-inputs" };

export function Input() {
  return (
    <Iris.Input
      aria-label="Search works"
      type="search"
      placeholder="Title or year"
    />
  );
}

export function TextArea() {
  return (
    <Iris.TextArea
      aria-label="Notes"
      rows={4}
      placeholder="Notes on the edition"
    />
  );
}

export function TextField() {
  return (
    <Iris.TextField
      label="Email"
      type="email"
      name="email"
      required
      description="Used to send your receipt."
    />
  );
}

export function TextAreaField() {
  return (
    <Iris.TextAreaField
      name="notes"
      label="Notes"
      rows={4}
      description="Visible to editors only."
      defaultValue="Framed print"
    />
  );
}

export function Label() {
  return (
    <Iris.Joined>
      <Iris.Label htmlFor="year">Year</Iris.Label>
      <Iris.Input type="number" id="year" defaultValue={2025} />
    </Iris.Joined>
  );
}

export function ClearableInput() {
  return (
    <Iris.Stack>
      {(["xsmall", "small", "medium", "large"] as const).map((size) => (
        <Iris.ClearableInput
          key={size}
          size={size}
          aria-label={size + " filter"}
          defaultValue="Drawing"
          placeholder="Search works"
        />
      ))}
    </Iris.Stack>
  );
}

export function CodeInput() {
  return (
    <Iris.CodeInput length={4} name="code" aria-label="Verification code" />
  );
}

export function PasswordInput() {
  return (
    <Iris.PasswordInput
      aria-label="Password"
      autoComplete="new-password"
      placeholder="New password"
    />
  );
}

export function KeyValueRow() {
  return (
    <Iris.KeyValueRow
      keyInput={{ defaultValue: "Year", name: "key" }}
      valueInput={{ type: "number", defaultValue: 2026, name: "value" }}
    />
  );
}

export function KeyValueEditor() {
  return (
    <Iris.KeyValueEditor
      name="metadata"
      defaultValue={[{ id: "medium", key: "Medium", value: "Pencil on paper" }]}
    />
  );
}

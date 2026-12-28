import { useState } from "react";
import {
  ClearableInput,
  MultiSelect,
  CodeInput,
  Code,
  PasswordInput,
  KeyValueEditor,
  Button,
  Form,
  FormField,
  FormLabel,
  FormMessage,
  FormControl,
  FormSubmit,
  Input,
  Joined,
  Stack,
  Label,
  type KeyValuePair,
} from "../../src";
import { formats } from "../shared";
export default { title: "Patterns/Forms", id: "forms-editing" };

export function Fields() {
  const [tags, setTags] = useState(["svg"]);
  return (
    <Stack>
      <ClearableInput aria-label="Filter" defaultValue="Drawing" />
      <Joined>
        <Label htmlFor="password">Password</Label>
        <PasswordInput id="password" autoComplete="new-password" />
      </Joined>
      <CodeInput aria-label="Verification code" name="code" />
      <MultiSelect
        label="Formats"
        options={formats}
        value={tags}
        onValueChange={setTags}
      />
      <output>{tags.join(", ")}</output>
    </Stack>
  );
}

export function Metadata() {
  const [rows, setRows] = useState<KeyValuePair[]>([
    { id: "year", key: "Year", value: "2025" },
    { id: "medium", key: "Medium", value: "Ink" },
  ]);
  const data = Object.fromEntries(rows.map(({ key, value }) => [key, value]));
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <Stack>
        <KeyValueEditor name="metadata" value={rows} onValueChange={setRows} />
        <output>
          {Object.keys(data).length === rows.length ? (
            <Code style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
              {JSON.stringify(data, null, 2)}
            </Code>
          ) : (
            "Keys must be unique."
          )}
        </output>
      </Stack>
    </form>
  );
}

export function Validation() {
  const [saved, setSaved] = useState(false);
  return (
    <Form
      onSubmit={(e) => {
        e.preventDefault();
        setSaved(true);
      }}
    >
      <Joined direction="vertical">
        <FormField name="email">
          <Joined>
            <FormLabel>Email</FormLabel>
            <FormControl asChild>
              <Input required type="email" />
            </FormControl>
          </Joined>
          <FormMessage match="valueMissing">
            Enter an email address.
          </FormMessage>
          <FormMessage match="typeMismatch">
            Check the email address.
          </FormMessage>
        </FormField>
        <FormSubmit asChild>
          <Button type="submit">Save</Button>
        </FormSubmit>
      </Joined>
      {saved && <output>Saved</output>}
    </Form>
  );
}

Fields.storyName = "Specialized inputs";

Metadata.storyName = "Key-value editing";

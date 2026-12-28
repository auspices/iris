import { useState, type FormEvent } from "react";
import {
  Button,
  ButtonLink,
  Toggle,
  ToggleGroup,
  ToggleItem,
  Input,
  TextField,
  TextArea,
  Label,
  Select,
  Checkbox,
  Switch,
  RadioGroup,
  RadioButton,
  Stack,
  Joined,
  Slider,
  Notice,
} from "../src";
import { formats } from "./examples";

export default { title: "Forms" };

export function Buttons() {
  return (
    <Stack>
      <Joined>
        <Button>Button</Button>
        <Button disabled>Disabled</Button>
        <ButtonLink href="#small">Link</ButtonLink>
      </Joined>
      <Joined id="small">
        <Button size="small">Small</Button>
        <Toggle size="small" defaultPressed>
          Toggle
        </Toggle>
      </Joined>
      <ToggleGroup type="multiple" aria-label="Style">
        <ToggleItem value="bold">Bold</ToggleItem>
        <ToggleItem value="italic">Italic</ToggleItem>
      </ToggleGroup>
    </Stack>
  );
}

export function Fields() {
  const [query, setQuery] = useState("");
  return (
    <Stack>
      <TextField label="Title" description="Use a short title." />
      <TextField
        label="Email"
        type="email"
        defaultValue="a@"
        error="Enter a complete email address."
      />
      <TextField label="Date" type="date" direction="vertical" />
      <TextField label="Artwork" type="file" accept="image/*" size="small" />
      <Joined>
        <Input
          type="text"
          aria-label="Search"
          placeholder="Search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button disabled={!query} onClick={() => setQuery("")}>
          Clear
        </Button>
      </Joined>
      <Joined direction="vertical">
        <Label htmlFor="notes">Notes</Label>
        <TextArea id="notes" rows={4} />
      </Joined>
    </Stack>
  );
}

export function Choices() {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setResult(
      JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
    );
  }
  const [result, setResult] = useState("");
  return (
    <form onSubmit={submit}>
      <Stack>
        <Joined>
          <Label htmlFor="format">Format</Label>
          <Select
            className="grow"
            name="format"
            id="format"
            required
            options={formats}
            placeholder="Choose…"
          />
        </Joined>
        <label className="check">
          <Checkbox name="grid" />
          Grid
        </label>
        <label className="check">
          <Switch name="invert" />
          Invert
        </label>
        <RadioGroup
          className="choices"
          aria-label="Size"
          name="size"
          defaultValue="a4"
        >
          <label>
            <RadioButton value="a4" />
            A4
          </label>
          <label>
            <RadioButton value="a5" />
            A5
          </label>
        </RadioGroup>
        <Button type="submit">Submit</Button>
        <output style={{ overflowWrap: "anywhere" }}>{result}</output>
      </Stack>
    </form>
  );
}

export function Range() {
  const [range, setRange] = useState([12, 60]);
  return (
    <Stack>
      <Slider
        label="Range"
        minStepsBetweenThumbs={1}
        value={range}
        onValueChange={setRange}
      />
      <Notice>{range.join(" – ")}</Notice>
      <Slider label="Volume" orientation="vertical" defaultValue={[30]} />
    </Stack>
  );
}

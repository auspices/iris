import { useState, type FormEvent } from "react";
import {
  Button,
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
} from "../../src";
import { formats } from "../shared";

export default { title: "Patterns/Forms", id: "forms" };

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
  const choiceStyle = {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    cursor: "pointer",
  };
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
        <Joined columns="max-content minmax(0, 1fr)">
          <Label htmlFor="format">Format</Label>
          <Select
            name="format"
            id="format"
            required
            options={formats}
            placeholder="Choose…"
          />
        </Joined>
        <label style={choiceStyle}>
          <Checkbox name="grid" />
          Grid
        </label>
        <label style={choiceStyle}>
          <Switch name="invert" />
          Invert
        </label>
        <RadioGroup
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem 1.5rem",
          }}
          aria-label="Size"
          name="size"
          defaultValue="a4"
        >
          <label style={choiceStyle}>
            <RadioButton value="a4" />
            A4
          </label>
          <label style={choiceStyle}>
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

Fields.storyName = "Labels, hints and errors";

Choices.storyName = "Submitting choices";

Range.storyName = "Range sliders";

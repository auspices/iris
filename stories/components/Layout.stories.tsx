import { useState } from "react";
import * as Iris from "../../src";

export default { title: "Components/Layout" };

export function Box() {
  return (
    <Iris.Box size="small" style={{ maxWidth: "18rem" }}>
      <Iris.Cell>Inherited small size</Iris.Cell>
    </Iris.Box>
  );
}

export function Surface() {
  return (
    <Iris.Joined direction="vertical">
      <Iris.Surface theme="light">
        <Iris.Cell>Light</Iris.Cell>
      </Iris.Surface>
      <Iris.Surface theme="dark">
        <Iris.Cell>Dark</Iris.Cell>
      </Iris.Surface>
    </Iris.Joined>
  );
}

export function Cell() {
  return (
    <Iris.Cell size="small" style={{ justifyContent: "space-between" }}>
      Edition <span>3 of 12</span>
    </Iris.Cell>
  );
}

export function Joined() {
  const [titles, setTitles] = useState(["Study I"]);
  const [title, setTitle] = useState("Study II");
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!title.trim()) return;
        setTitles([...titles, title.trim()]);
        setTitle("");
      }}
    >
      <Iris.Joined columns="1fr 2fr auto">
        <Iris.Label htmlFor="title">Title</Iris.Label>
        <Iris.Input
          id="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <Iris.IconButton type="submit" icon="plus" label="Add title" />
        {titles.map((entry, i) => (
          <Iris.Cell span={3} key={i}>
            {entry}
          </Iris.Cell>
        ))}
      </Iris.Joined>
    </form>
  );
}

export function Stack() {
  return (
    <Iris.Stack direction="horizontal" gap="small" wrap>
      {["Paper", "Ink", "Graphite"].map((label) => (
        <Iris.Cell key={label}>{label}</Iris.Cell>
      ))}
    </Iris.Stack>
  );
}

export function Split() {
  return (
    <Iris.Split>
      <Iris.Cell>Year</Iris.Cell>
      <Iris.Cell>2026</Iris.Cell>
    </Iris.Split>
  );
}

export function Grid() {
  return (
    <Iris.Grid minWidth="9rem">
      {Array.from({ length: 6 }, (_, i) => (
        <Iris.Cell key={i}>Study {i + 1}</Iris.Cell>
      ))}
    </Iris.Grid>
  );
}

export function Separator() {
  return (
    <Iris.Stack>
      <span>Original edition</span>
      <Iris.Separator />
      <span>Reprints</span>
    </Iris.Stack>
  );
}

export function ScrollArea() {
  return (
    <Iris.ScrollArea style={{ height: 140 }} aria-label="Works">
      <Iris.Joined direction="vertical">
        {Array.from({ length: 20 }, (_, i) => (
          <Iris.Cell key={i}>Work {i + 1}</Iris.Cell>
        ))}
      </Iris.Joined>
    </Iris.ScrollArea>
  );
}

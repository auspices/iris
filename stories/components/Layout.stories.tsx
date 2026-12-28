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

export function DefinitionList() {
  return (
    <Iris.DefinitionList>
      <dt>Title</dt>
      <dd>Study</dd>
      <dt>Medium</dt>
      <dd>Ink on paper</dd>
      <dt>Year</dt>
      <dd>2026</dd>
    </Iris.DefinitionList>
  );
}

export function Table() {
  return (
    <Iris.Table aria-label="Editions" size="small">
      <thead>
        <tr>
          <th scope="col">Work</th>
          <th scope="col">Year</th>
          <th scope="col">Edition</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Transit</th>
          <td>2023</td>
          <td>12 of 50</td>
        </tr>
        <tr>
          <th scope="row">Aperture</th>
          <td>2026</td>
          <td>2 of 25</td>
        </tr>
      </tbody>
    </Iris.Table>
  );
}

export function TableButton() {
  const [ascending, setAscending] = useState(true);
  const [selected, setSelected] = useState<number>();
  const years = ascending ? [2025, 2026] : [2026, 2025];
  return (
    <Iris.Table aria-label="Editions">
      <thead>
        <tr>
          <th scope="col" aria-sort={ascending ? "ascending" : "descending"}>
            <Iris.TableButton onClick={() => setAscending(!ascending)}>
              Year <Iris.Icon name={ascending ? "up" : "down"} />
            </Iris.TableButton>
          </th>
          <th scope="col">Proof</th>
        </tr>
      </thead>
      <tbody>
        {years.map((year) => (
          <tr key={year}>
            <th scope="row">{year}</th>
            <td>
              <Iris.TableButton
                aria-pressed={selected === year}
                onClick={() =>
                  setSelected(selected === year ? undefined : year)
                }
              >
                {selected === year ? "Selected" : "Select"}
              </Iris.TableButton>
            </td>
          </tr>
        ))}
      </tbody>
    </Iris.Table>
  );
}

export function TableLink() {
  return (
    <Iris.Table aria-label="Print index">
      <thead>
        <tr>
          <th scope="col">
            <Iris.TableLink href="#editions">Editions</Iris.TableLink>
          </th>
          <th scope="col">Year</th>
        </tr>
      </thead>
      <tbody id="editions">
        <tr id="transit">
          <td>
            <Iris.TableLink href="#transit">Transit</Iris.TableLink>
          </td>
          <td>2023</td>
        </tr>
      </tbody>
    </Iris.Table>
  );
}

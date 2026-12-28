import { useState } from "react";
import * as Iris from "../../src";

export default {
  title: "Components/Actions/Buttons and toggles",
  id: "components-actions",
};

export function Button() {
  const [count, setCount] = useState(0);
  return (
    <Iris.Joined>
      <Iris.Button onClick={() => setCount(count + 1)}>Add print</Iris.Button>
      <Iris.Button disabled={!count} onClick={() => setCount(0)}>
        Reset ({count})
      </Iris.Button>
    </Iris.Joined>
  );
}

export function ButtonLink() {
  return (
    <Iris.ButtonLink
      href="https://auspices-eos.netlify.app/"
      target="_blank"
      rel="noreferrer"
    >
      Open Eos
    </Iris.ButtonLink>
  );
}

export function PlainButton() {
  const [visible, setVisible] = useState(false);
  return (
    <Iris.PlainButton
      aria-expanded={visible}
      onClick={() => setVisible(!visible)}
    >
      {visible ? "Hide year · 2026" : "Show year"}
    </Iris.PlainButton>
  );
}

export function Icon() {
  return (
    <Iris.Joined size="small">
      {(
        [
          "left",
          "up",
          "right",
          "down",
          "plus",
          "minus",
          "check",
          "close",
          "more",
        ] as const
      ).map((name) => (
        <Iris.Cell key={name} title={name}>
          <Iris.Icon name={name} />
        </Iris.Cell>
      ))}
    </Iris.Joined>
  );
}

export function IconButton() {
  const [page, setPage] = useState(1);
  return (
    <Iris.Joined>
      <Iris.IconButton
        label="Previous"
        icon="left"
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      />
      <Iris.Cell>{page} of 5</Iris.Cell>
      <Iris.IconButton
        label="Next"
        icon="right"
        disabled={page === 5}
        onClick={() => setPage(page + 1)}
      />
    </Iris.Joined>
  );
}

export function Toggle() {
  return <Iris.Toggle defaultPressed>Show guides</Iris.Toggle>;
}

export function ToggleGroup() {
  return (
    <Iris.ToggleGroup
      type="single"
      defaultValue="center"
      aria-label="Alignment"
    >
      <Iris.ToggleItem value="left">Left</Iris.ToggleItem>
      <Iris.ToggleItem value="center">Center</Iris.ToggleItem>
      <Iris.ToggleItem value="right">Right</Iris.ToggleItem>
    </Iris.ToggleGroup>
  );
}

export function ToggleItem() {
  return (
    <Iris.ToggleGroup
      type="multiple"
      aria-label="Annotations"
      defaultValue={["title"]}
    >
      <Iris.ToggleItem value="title">Title</Iris.ToggleItem>
      <Iris.ToggleItem value="year">Year</Iris.ToggleItem>
      <Iris.ToggleItem value="price" disabled>
        Price
      </Iris.ToggleItem>
    </Iris.ToggleGroup>
  );
}

export function ActionList() {
  const [tool, setTool] = useState("Pencil");
  return (
    <Iris.ActionList aria-label="Tools">
      {["Pencil", "Brush", "Eraser"].map((t) => (
        <Iris.ActionItem
          key={t}
          onClick={() => setTool(t)}
          aria-pressed={tool === t}
        >
          {t}
          {t === tool && <Iris.Icon name="check" />}
        </Iris.ActionItem>
      ))}
    </Iris.ActionList>
  );
}

export function ActionLabel() {
  return (
    <Iris.ActionList>
      <Iris.ActionLabel>Clipboard</Iris.ActionLabel>
      <Iris.ActionItem disabled>Paste</Iris.ActionItem>
    </Iris.ActionList>
  );
}

export function ActionItem() {
  const [copies, setCopies] = useState(0);
  return (
    <Iris.ActionList aria-label="Copies">
      <Iris.ActionItem onClick={() => setCopies(copies + 1)}>
        Duplicate ({copies})
      </Iris.ActionItem>
      <Iris.ActionItem disabled={!copies} onClick={() => setCopies(0)}>
        Remove copies
      </Iris.ActionItem>
    </Iris.ActionList>
  );
}

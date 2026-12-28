import { useState } from "react";
import * as Iris from "../../src";

export default {
  title: "Components/Actions/Toolbar",
  id: "components-toolbar",
};

export function Toolbar() {
  return (
    <Iris.Toolbar aria-label="Formatting" size="small">
      <Iris.ToolbarToggleGroup type="multiple" aria-label="Style">
        <Iris.ToolbarToggleItem value="bold">Bold</Iris.ToolbarToggleItem>
        <Iris.ToolbarToggleItem value="italic">Italic</Iris.ToolbarToggleItem>
      </Iris.ToolbarToggleGroup>
      <Iris.ToolbarLink href="https://auspices-eos.netlify.app/">
        Eos
      </Iris.ToolbarLink>
    </Iris.Toolbar>
  );
}

export function ToolbarButton() {
  const [n, setN] = useState(100);
  return (
    <Iris.Toolbar aria-label="Formatting">
      <Iris.ToolbarButton onClick={() => setN(n + 10)}>
        Zoom to {n + 10}%
      </Iris.ToolbarButton>
      <Iris.ToolbarButton onClick={() => setN(100)}>Reset</Iris.ToolbarButton>
    </Iris.Toolbar>
  );
}

export function ToolbarLink() {
  return (
    <Iris.Toolbar aria-label="Formatting">
      <Iris.ToolbarLink
        href="https://auspices-eos.netlify.app/"
        target="_blank"
        rel="noreferrer"
      >
        Open reference
      </Iris.ToolbarLink>
    </Iris.Toolbar>
  );
}

export function ToolbarToggleGroup() {
  return (
    <Iris.Toolbar aria-label="Formatting">
      <Iris.ToolbarToggleGroup
        type="single"
        aria-label="Alignment"
        defaultValue="left"
      >
        <Iris.ToolbarToggleItem value="left">Left</Iris.ToolbarToggleItem>
        <Iris.ToolbarToggleItem value="right">Right</Iris.ToolbarToggleItem>
      </Iris.ToolbarToggleGroup>
    </Iris.Toolbar>
  );
}

export function ToolbarToggleItem() {
  return (
    <Iris.Toolbar aria-label="Formatting">
      <Iris.ToolbarToggleGroup
        type="multiple"
        aria-label="Style"
        defaultValue={["bold"]}
      >
        <Iris.ToolbarToggleItem value="bold">
          <strong>Bold</strong>
        </Iris.ToolbarToggleItem>
        <Iris.ToolbarToggleItem value="strike" disabled>
          <s>Strike</s>
        </Iris.ToolbarToggleItem>
      </Iris.ToolbarToggleGroup>
    </Iris.Toolbar>
  );
}

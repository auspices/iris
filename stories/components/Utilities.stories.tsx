import { useState } from "react";
import * as Iris from "../../src";

export default { title: "Components/Utilities" };

export function AccessibleIcon() {
  return (
    <Iris.Button>
      <Iris.AccessibleIcon label="Add drawing">
        <Iris.Icon name="plus" />
      </Iris.AccessibleIcon>
    </Iris.Button>
  );
}

export function VisuallyHidden() {
  return (
    <Iris.Button>
      <Iris.Icon name="check" />
      <Iris.VisuallyHidden>Approve proof</Iris.VisuallyHidden>
    </Iris.Button>
  );
}

export function DirectionProvider() {
  return (
    <Iris.DirectionProvider dir="rtl">
      <Iris.ToggleGroup
        dir="rtl"
        type="single"
        aria-label="Page"
        defaultValue="1"
      >
        <Iris.ToggleItem value="1">١</Iris.ToggleItem>
        <Iris.ToggleItem value="2">٢</Iris.ToggleItem>
      </Iris.ToggleGroup>
    </Iris.DirectionProvider>
  );
}

export function Portal() {
  const [open, setOpen] = useState(false);
  return (
    <Iris.Box>
      <Iris.Button onClick={() => setOpen(!open)}>
        {open ? "Hide" : "Show"} status
      </Iris.Button>
      {open && (
        <Iris.Portal>
          <Iris.Notice style={{ position: "fixed", bottom: 24, right: 24 }}>
            Saved
          </Iris.Notice>
        </Iris.Portal>
      )}
    </Iris.Box>
  );
}

export function Slot() {
  const [count, setCount] = useState(0);
  return (
    <Iris.Slot onClick={() => setCount(count + 1)}>
      <Iris.Button>Copies ({count})</Iris.Button>
    </Iris.Slot>
  );
}

export function DismissableLayerProvider() {
  return (
    <Iris.DismissableLayerProvider
      onInertElementsAdded={(nodes) => {
        for (const node of nodes) {
          if (node instanceof HTMLElement && node.matches("[data-drag-handle]"))
            node.style.pointerEvents = "auto";
        }
      }}
    >
      <Iris.Dialog>
        <Iris.DialogTrigger asChild>
          <Iris.Button>Open preview</Iris.Button>
        </Iris.DialogTrigger>
        <Iris.DialogContent>
          <Iris.DialogTitle>Preview</Iris.DialogTitle>
          <Iris.DialogDescription>
            Press Escape to close.
          </Iris.DialogDescription>
          <Iris.DialogClose asChild>
            <Iris.Button>Close</Iris.Button>
          </Iris.DialogClose>
        </Iris.DialogContent>
      </Iris.Dialog>
    </Iris.DismissableLayerProvider>
  );
}

import { useState } from "react";
import * as Iris from "../../src";

export default {
  title: "Components/Menus/Context menu",
  id: "components-contextmenu",
};

export function ContextMenu() {
  const [pinned, setPinned] = useState(false);
  return (
    <Iris.ContextMenu>
      <Iris.ContextMenuTrigger asChild>
        <Iris.Cell tabIndex={0}>
          {pinned ? "Pinned" : "Right click to pin"}
        </Iris.Cell>
      </Iris.ContextMenuTrigger>
      <Iris.ContextMenuContent>
        <Iris.ContextMenuItem onSelect={() => setPinned(!pinned)}>
          {pinned ? "Unpin" : "Pin"}
        </Iris.ContextMenuItem>
      </Iris.ContextMenuContent>
    </Iris.ContextMenu>
  );
}

export function ContextMenuTrigger() {
  return (
    <Iris.ContextMenu>
      <Iris.ContextMenuTrigger asChild>
        <Iris.Cell tabIndex={0}>Right click or press Shift + F10</Iris.Cell>
      </Iris.ContextMenuTrigger>
      <Iris.ContextMenuContent>
        <Iris.ContextMenuItem disabled>Paste</Iris.ContextMenuItem>
      </Iris.ContextMenuContent>
    </Iris.ContextMenu>
  );
}

export function ContextMenuContent() {
  return (
    <Iris.ContextMenu>
      <Iris.ContextMenuTrigger asChild>
        <Iris.Cell tabIndex={0}>Right click for actions</Iris.Cell>
      </Iris.ContextMenuTrigger>
      <Iris.ContextMenuContent size="medium">
        <Iris.ContextMenuItem>Copy</Iris.ContextMenuItem>
        <Iris.ContextMenuItem>Duplicate</Iris.ContextMenuItem>
      </Iris.ContextMenuContent>
    </Iris.ContextMenu>
  );
}

export function ContextMenuItem() {
  const [title, setTitle] = useState("Right click to rename");
  return (
    <Iris.ContextMenu>
      <Iris.ContextMenuTrigger asChild>
        <Iris.Cell tabIndex={0}>{title}</Iris.Cell>
      </Iris.ContextMenuTrigger>
      <Iris.ContextMenuContent>
        <Iris.ContextMenuItem onSelect={() => setTitle("Untitled")}>
          Reset title
        </Iris.ContextMenuItem>
      </Iris.ContextMenuContent>
    </Iris.ContextMenu>
  );
}

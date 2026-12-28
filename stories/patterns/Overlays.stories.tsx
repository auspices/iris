import { useState } from "react";
import { Actions } from "../shared";
import {
  Button,
  Cell,
  ConfirmDialog,
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  Stack,
} from "../../src";
export default { title: "Patterns/Overlays", id: "overlays" };
export const Triggers = Actions;
export function Confirmation() {
  const [removed, setRemoved] = useState(false);
  return removed ? (
    <Button onClick={() => setRemoved(false)}>Undo removal</Button>
  ) : (
    <ConfirmDialog
      trigger={<Button>Remove</Button>}
      title="Remove drawing?"
      description="This removes the drawing from the current edition."
      confirmLabel="Remove drawing"
      onConfirm={() => setRemoved(true)}
    />
  );
}
export function ContextActions() {
  const [action, setAction] = useState("");
  return (
    <Stack>
      <ContextMenu>
        <ContextMenuTrigger asChild>
          <Cell tabIndex={0}>Right click or press Shift + F10</Cell>
        </ContextMenuTrigger>
        <ContextMenuContent>
          {["Duplicate", "Remove"].map((label) => (
            <ContextMenuItem key={label} onSelect={() => setAction(label)}>
              {label}
            </ContextMenuItem>
          ))}
        </ContextMenuContent>
      </ContextMenu>
      <output>{action}</output>
    </Stack>
  );
}

ContextActions.storyName = "Context menu";

import { useState } from "react";
import * as Iris from "../../src";

export default {
  title: "Components/Overlays/Dialogs",
  id: "components-dialogs",
};

export function Dialog() {
  return (
    <Iris.Dialog>
      <Iris.DialogTrigger asChild>
        <Iris.Button>View edition</Iris.Button>
      </Iris.DialogTrigger>
      <Iris.DialogContent>
        <Iris.DialogTitle>Transit</Iris.DialogTitle>
        <Iris.DialogDescription>
          Screenprint on paper, 2023
        </Iris.DialogDescription>
        <Iris.Split>
          <Iris.Cell>Edition</Iris.Cell>
          <Iris.Cell>12 of 50</Iris.Cell>
        </Iris.Split>
        <Iris.DialogClose asChild>
          <Iris.Button>Close</Iris.Button>
        </Iris.DialogClose>
      </Iris.DialogContent>
    </Iris.Dialog>
  );
}

export function DialogTrigger() {
  return (
    <Iris.Dialog>
      <Iris.DialogTrigger asChild>
        <Iris.IconButton icon="plus" label="New drawing" />
      </Iris.DialogTrigger>
      <Iris.DialogContent>
        <Iris.DialogTitle>New drawing</Iris.DialogTitle>
        <Iris.DialogDescription>Choose a title.</Iris.DialogDescription>
        <Iris.TextField label="Title" placeholder="Untitled" />
        <Iris.DialogClose asChild>
          <Iris.Button>Cancel</Iris.Button>
        </Iris.DialogClose>
      </Iris.DialogContent>
    </Iris.Dialog>
  );
}

export function DialogContent() {
  return (
    <Iris.Dialog>
      <Iris.DialogTrigger asChild>
        <Iris.Button>Preview</Iris.Button>
      </Iris.DialogTrigger>
      <Iris.DialogContent size="small">
        <Iris.DialogTitle>Proof</Iris.DialogTitle>
        <Iris.DialogDescription>A5 · Landscape</Iris.DialogDescription>
        <Iris.Placeholder style={{ aspectRatio: "210 / 148" }} />
        <Iris.DialogClose asChild>
          <Iris.Button>Close</Iris.Button>
        </Iris.DialogClose>
      </Iris.DialogContent>
    </Iris.Dialog>
  );
}

export function DialogTitle() {
  return (
    <Iris.Dialog>
      <Iris.DialogTrigger asChild>
        <Iris.Button>View file</Iris.Button>
      </Iris.DialogTrigger>
      <Iris.DialogContent>
        <Iris.DialogTitle>Study.svg</Iris.DialogTitle>
        <Iris.DialogDescription>Vector drawing, 24 KB</Iris.DialogDescription>
        <Iris.DialogClose asChild>
          <Iris.Button>Close</Iris.Button>
        </Iris.DialogClose>
      </Iris.DialogContent>
    </Iris.Dialog>
  );
}

export function DialogDescription() {
  return (
    <Iris.Dialog>
      <Iris.DialogTrigger asChild>
        <Iris.Button>Paper details</Iris.Button>
      </Iris.DialogTrigger>
      <Iris.DialogContent>
        <Iris.DialogTitle>Cotton rag</Iris.DialogTitle>
        <Iris.DialogDescription>
          A textured, acid-free paper for pigment printing. Sold in packs of ten
          sheets.
        </Iris.DialogDescription>
        <Iris.DialogClose asChild>
          <Iris.Button>Close</Iris.Button>
        </Iris.DialogClose>
      </Iris.DialogContent>
    </Iris.Dialog>
  );
}

export function DialogClose() {
  return (
    <Iris.Dialog>
      <Iris.DialogTrigger asChild>
        <Iris.Button>Edit title</Iris.Button>
      </Iris.DialogTrigger>
      <Iris.DialogContent>
        <Iris.DialogTitle>Title</Iris.DialogTitle>
        <Iris.DialogDescription>
          Changes will be discarded on close.
        </Iris.DialogDescription>
        <Iris.TextField label="Name" defaultValue="Study" />
        <Iris.DialogClose asChild>
          <Iris.Button>Discard changes</Iris.Button>
        </Iris.DialogClose>
      </Iris.DialogContent>
    </Iris.Dialog>
  );
}

export function ConfirmDialog() {
  const [removed, setRemoved] = useState(false);
  return removed ? (
    <Iris.Button onClick={() => setRemoved(false)}>Restore</Iris.Button>
  ) : (
    <Iris.ConfirmDialog
      trigger={<Iris.Button>Remove</Iris.Button>}
      title="Remove drawing?"
      description="This removes the drawing from the edition."
      confirmLabel="Remove"
      onConfirm={() => setRemoved(true)}
    />
  );
}

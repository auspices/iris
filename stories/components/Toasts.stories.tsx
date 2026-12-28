import { useState } from "react";
import * as Iris from "../../src";

export default { title: "Components/Feedback/Toasts", id: "components-toasts" };

export function ToastProvider() {
  const [open, setOpen] = useState(false);
  return (
    <Iris.ToastProvider duration={2500} swipeDirection="right">
      <Iris.Button onClick={() => setOpen(true)}>Notify</Iris.Button>
      <Iris.Toast open={open} onOpenChange={setOpen}>
        <Iris.ToastTitle>Saved to drafts</Iris.ToastTitle>
      </Iris.Toast>
      <Iris.ToastViewport />
    </Iris.ToastProvider>
  );
}

export function Toast() {
  const [open, setOpen] = useState(false);
  return (
    <Iris.ToastProvider>
      <Iris.Button onClick={() => setOpen(true)}>Notify</Iris.Button>
      <Iris.Toast open={open} onOpenChange={setOpen}>
        <Iris.ToastTitle>Saved</Iris.ToastTitle>
        <Iris.ToastDescription>Study.svg</Iris.ToastDescription>
      </Iris.Toast>
      <Iris.ToastViewport />
    </Iris.ToastProvider>
  );
}

export function ToastTitle() {
  const [open, setOpen] = useState(false);
  return (
    <Iris.ToastProvider>
      <Iris.Button onClick={() => setOpen(true)}>Notify</Iris.Button>
      <Iris.Toast open={open} onOpenChange={setOpen}>
        <Iris.ToastTitle>Edition created</Iris.ToastTitle>
      </Iris.Toast>
      <Iris.ToastViewport />
    </Iris.ToastProvider>
  );
}

export function ToastDescription() {
  const [open, setOpen] = useState(false);
  return (
    <Iris.ToastProvider>
      <Iris.Button onClick={() => setOpen(true)}>Notify</Iris.Button>
      <Iris.Toast open={open} onOpenChange={setOpen}>
        <div>
          <Iris.ToastTitle>Upload complete</Iris.ToastTitle>
          <Iris.ToastDescription>
            Three drawings added to the archive.
          </Iris.ToastDescription>
        </div>
      </Iris.Toast>
      <Iris.ToastViewport />
    </Iris.ToastProvider>
  );
}

export function ToastClose() {
  const [open, setOpen] = useState(false);
  return (
    <Iris.ToastProvider>
      <Iris.Button onClick={() => setOpen(true)}>Notify</Iris.Button>
      <Iris.Toast open={open} onOpenChange={setOpen}>
        <Iris.ToastTitle>Archive updated</Iris.ToastTitle>
        <Iris.ToastClose asChild>
          <Iris.PlainButton aria-label="Dismiss">
            <Iris.Icon name="close" />
          </Iris.PlainButton>
        </Iris.ToastClose>
      </Iris.Toast>
      <Iris.ToastViewport />
    </Iris.ToastProvider>
  );
}

export function ToastAction() {
  const [archived, setArchived] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <Iris.ToastProvider>
      <Iris.Button
        onClick={() => {
          setArchived(true);
          setOpen(true);
        }}
      >
        {archived ? "Archived" : "Archive"}
      </Iris.Button>
      <Iris.Toast open={open} onOpenChange={setOpen}>
        <Iris.ToastTitle>Archived</Iris.ToastTitle>
        <Iris.ToastAction altText="Restore the drawing" asChild>
          <Iris.PlainButton onClick={() => setArchived(false)}>
            Undo
          </Iris.PlainButton>
        </Iris.ToastAction>
      </Iris.Toast>
      <Iris.ToastViewport />
    </Iris.ToastProvider>
  );
}

export function ToastViewport() {
  const [open, setOpen] = useState(false);
  return (
    <Iris.ToastProvider>
      <Iris.Button onClick={() => setOpen(true)}>
        Notify at top right
      </Iris.Button>
      <Iris.Toast open={open} onOpenChange={setOpen}>
        <Iris.ToastTitle>Sent to printer</Iris.ToastTitle>
      </Iris.Toast>
      <Iris.ToastViewport hotkey={["F8"]} style={{ top: 16, bottom: "auto" }} />
    </Iris.ToastProvider>
  );
}

export function Toaster() {
  function Save() {
    const { toast } = Iris.useToast();
    return <Iris.Button onClick={() => toast("Saved")}>Save</Iris.Button>;
  }
  return (
    <Iris.Toaster position="top-left" limit={2}>
      <Save />
    </Iris.Toaster>
  );
}

export function UseToast() {
  function Export() {
    const { toast, update } = Iris.useToast();
    const [id, setId] = useState<number>();
    return (
      <Iris.Button
        onClick={() => {
          if (id === undefined)
            setId(toast({ title: "Exporting…", tone: "loading" }));
          else {
            update(id, { title: "Export complete", tone: "success" });
            setId(undefined);
          }
        }}
      >
        {id === undefined ? "Start export" : "Finish export"}
      </Iris.Button>
    );
  }
  return (
    <Iris.Toaster>
      <Export />
    </Iris.Toaster>
  );
}

UseToast.storyName = "useToast";

import {
  Notice,
  Toaster,
  useToast,
  Banner,
  LoadingCell,
  UploadProgress,
  Progress,
  Stack,
  Spinner,
  Skeleton,
  Tag,
  PlainButton,
  ToastProvider,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastViewport,
  Button,
} from "../../src";
import { useState } from "react";
export default { title: "Patterns/Feedback", id: "feedback" };
export function Loading() {
  return (
    <Stack>
      <Spinner />
      <Progress value={60} aria-label="Upload" />
      <Skeleton />
      <Skeleton style={{ width: "75%" }} />
    </Stack>
  );
}
export function Messages() {
  return (
    <Stack>
      <Notice>
        Drawing saved. <Tag tone="neutral">Draft</Tag>
      </Notice>
      <Notice role="alert">This drawing could not be saved.</Notice>
    </Stack>
  );
}
export function Notification() {
  const [open, setOpen] = useState(false);
  return (
    <ToastProvider>
      <Button onClick={() => setOpen(true)}>Show notification</Button>
      <Toast open={open} onOpenChange={setOpen}>
        <ToastTitle>Drawing saved</ToastTitle>
        <ToastDescription>Filed under Editions.</ToastDescription>
        <ToastClose asChild>
          <PlainButton style={{ textDecoration: "underline" }}>
            Dismiss
          </PlainButton>
        </ToastClose>
      </Toast>
      <ToastViewport />
    </ToastProvider>
  );
}

function Notifications() {
  const { toast, update, dismiss } = useToast();
  const [pending, setPending] = useState<number>();
  const [removed, setRemoved] = useState(false);
  return (
    <Stack>
      <Stack direction="horizontal" gap="small" wrap>
        <Button onClick={() => toast("Saved")}>Save</Button>
        <Button
          onClick={() =>
            toast({
              title: "Export failed",
              description: "Choose another format.",
              tone: "error",
            })
          }
        >
          Error
        </Button>
        <Button
          onClick={() => {
            setRemoved(true);
            toast({
              title: "Drawing removed",
              action: { label: "Undo", onClick: () => setRemoved(false) },
            });
          }}
          disabled={removed}
        >
          Remove drawing
        </Button>
        <Button
          onClick={() => {
            if (pending === undefined)
              setPending(
                toast({ title: "Uploading drawing…", tone: "loading" }),
              );
            else {
              update(pending, { title: "Upload complete", tone: "success" });
              setPending(undefined);
            }
          }}
        >
          {pending === undefined ? "Start upload" : "Finish upload"}
        </Button>
        <Button
          onClick={() => {
            dismiss();
            setPending(undefined);
            setRemoved(false);
          }}
        >
          Dismiss all
        </Button>
      </Stack>
      <output>{removed ? "No drawings" : "1 drawing"}</output>
    </Stack>
  );
}
export function ToastQueue() {
  return (
    <Toaster limit={3}>
      <Notifications />
    </Toaster>
  );
}
export function Status() {
  return (
    <Stack>
      <Banner>Changes are saved locally.</Banner>
      <LoadingCell>Preparing edition…</LoadingCell>
      <UploadProgress value={54} label="Edition.pdf" />
    </Stack>
  );
}

Messages.storyName = "Notices";

Notification.storyName = "Single toast";

ToastQueue.storyName = "Toast queue";

Status.storyName = "Banners and uploads";

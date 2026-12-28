import { useState } from "react";
import * as Iris from "../../src";

export default {
  title: "Components/Feedback/Status",
  id: "components-feedback",
};

export function Notice() {
  return (
    <Iris.Joined direction="vertical">
      <Iris.Notice>Saved to drafts.</Iris.Notice>
      <Iris.Notice role="alert">
        No connection. Changes are stored locally.
      </Iris.Notice>
    </Iris.Joined>
  );
}

export function Banner() {
  const [visible, setVisible] = useState(true);
  return visible ? (
    <Iris.Banner onDismiss={() => setVisible(false)}>
      New editions are available.
    </Iris.Banner>
  ) : (
    <Iris.Button onClick={() => setVisible(true)}>Restore banner</Iris.Button>
  );
}

export function Progress() {
  return <Iris.Progress value={3} max={5} aria-label="Files processed" />;
}

export function UploadProgress() {
  return <Iris.UploadProgress label="Edition.pdf" value={68} />;
}

export function Spinner() {
  return (
    <Iris.Cell>
      <Iris.Spinner /> Preparing proof
    </Iris.Cell>
  );
}

export function LoadingCell() {
  return <Iris.LoadingCell loading>Loading inventory…</Iris.LoadingCell>;
}

export function Skeleton() {
  return (
    <Iris.Stack gap="small">
      <Iris.Skeleton />
      <Iris.Skeleton style={{ width: "60%" }} />
    </Iris.Stack>
  );
}

import { useState } from "react";
import * as Iris from "../../src";

export default { title: "Components/Media" };

export function Avatar() {
  return <Iris.Avatar alt="Studio archive" fallback="SA" />;
}

export function Image() {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><rect width="160" height="160" fill="white"/><circle cx="80" cy="80" r="64" fill="none" stroke="black"/></svg>';
  return (
    <Iris.Image
      src={"data:image/svg+xml," + encodeURIComponent(svg)}
      width={160}
      height={160}
      alt="Black circle on white"
      indicator
    />
  );
}

export function AspectRatio() {
  return (
    <Iris.AspectRatio ratio={4 / 3} maxHeight={240}>
      <Iris.Placeholder style={{ height: "100%" }} />
    </Iris.AspectRatio>
  );
}

export function Placeholder() {
  return (
    <Iris.Placeholder
      style={{ width: "100%", height: 180 }}
      aria-label="No preview available"
      role="img"
    />
  );
}

export function FileGrid() {
  const [selected, setSelected] = useState(["01"]);
  return (
    <Iris.Stack>
      <Iris.FileGrid
        aria-label="Files"
        value={selected}
        onValueChange={setSelected}
        files={["01", "02", "03"].map((id) => ({
          id,
          label: "Study " + id + ".svg",
          children: (
            <Iris.Placeholder style={{ width: "75%", aspectRatio: 1 }} />
          ),
        }))}
      />
      <output>{selected.length} selected</output>
    </Iris.Stack>
  );
}

export function FileTile() {
  const [selected, setSelected] = useState(false);
  return (
    <Iris.FileTile
      style={{ width: "8rem" }}
      label="Drawing.svg"
      meta="24 KB"
      aria-pressed={selected}
      onClick={() => setSelected(!selected)}
    >
      <Iris.Placeholder style={{ width: "72%", aspectRatio: "3 / 4" }} />
    </Iris.FileTile>
  );
}

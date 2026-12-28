import { useState } from "react";
import * as Iris from "../../src";

export default { title: "Components/Media" };

export function Avatar() {
  return <Iris.Avatar alt="Studio archive" fallback="SA" />;
}

export function Image() {
  return (
    <Iris.Image
      src="https://picsum.photos/id/42/320/320"
      width={160}
      height={160}
      alt="Coffee on a café table"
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
  const [selected, setSelected] = useState(["42"]);
  return (
    <Iris.Stack>
      <Iris.FileGrid
        aria-label="Files"
        value={selected}
        onValueChange={setSelected}
        files={[42, 12, 57].map((photo, index) => ({
          id: String(photo),
          label: "Study " + (index + 1) + ".jpg",
          children: (
            <Iris.Image
              alt=""
              src={`https://picsum.photos/id/${photo}/300/300`}
              width={300}
              height={300}
            />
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
      label="Canal.jpg"
      meta="300 × 400"
      aria-pressed={selected}
      onClick={() => setSelected(!selected)}
    >
      <Iris.Image
        alt=""
        src="https://picsum.photos/id/164/300/400"
        width={300}
        height={400}
      />
    </Iris.FileTile>
  );
}

export function FileLink() {
  return (
    <Iris.FileLink
      href="#canal"
      style={{ width: "8rem" }}
      label="Canal.jpg"
      meta="400 × 300"
    >
      <Iris.Image
        alt=""
        src="https://picsum.photos/id/164/400/300"
        width={400}
        height={300}
      />
    </Iris.FileLink>
  );
}

import { useState } from "react";
import * as Iris from "../../src";

export default { title: "Patterns/Joined grids", id: "layout-joined" };

export function DimensionsForm() {
  const [width, setWidth] = useState("210");
  const [height, setHeight] = useState("297");
  return (
    <Iris.Joined columns="max-content 1fr auto" style={{ maxWidth: "28rem" }}>
      <Iris.Cell span="full">Paper size</Iris.Cell>
      <Iris.Label htmlFor="width">Width</Iris.Label>
      <Iris.Input
        id="width"
        type="number"
        min={1}
        value={width}
        onChange={(event) => setWidth(event.target.value)}
      />
      <Iris.Cell>mm</Iris.Cell>
      <Iris.Label htmlFor="height">Height</Iris.Label>
      <Iris.Input
        id="height"
        type="number"
        min={1}
        value={height}
        onChange={(event) => setHeight(event.target.value)}
      />
      <Iris.Cell>mm</Iris.Cell>
      <Iris.Joined span="full" equal>
        <Iris.Button
          onClick={() => {
            setWidth(height);
            setHeight(width);
          }}
        >
          Rotate
        </Iris.Button>
        <Iris.Button
          onClick={() => {
            setWidth("210");
            setHeight("297");
          }}
        >
          Reset to A4
        </Iris.Button>
      </Iris.Joined>
    </Iris.Joined>
  );
}

export function ControlPanel() {
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [invert, setInvert] = useState(false);
  return (
    <Iris.Joined columns={4} size="small" style={{ maxWidth: "36rem" }}>
      <Iris.Cell
        span={2}
        rowSpan={3}
        style={{ padding: 0, position: "relative" }}
      >
        <img
          src="https://picsum.photos/id/164/600/220"
          alt="Colorful houses along a canal"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: `brightness(${brightness}%) contrast(${contrast}%) invert(${Number(invert)})`,
          }}
        />
      </Iris.Cell>
      <Iris.Slider
        label="Brightness"
        max={200}
        value={[brightness]}
        readout={brightness + "%"}
        style={{ gridColumn: "span 2" }}
        onValueChange={([v]) => setBrightness(v)}
      />
      <Iris.Slider
        label="Contrast"
        max={200}
        value={[contrast]}
        readout={contrast + "%"}
        style={{ gridColumn: "span 2" }}
        onValueChange={([v]) => setContrast(v)}
      />
      <Iris.Toggle pressed={invert} onPressedChange={setInvert}>
        Invert
      </Iris.Toggle>
      <Iris.Button
        onClick={() => {
          setBrightness(100);
          setContrast(100);
          setInvert(false);
        }}
      >
        Reset
      </Iris.Button>
    </Iris.Joined>
  );
}

export function ResponsiveEdition() {
  const [title, setTitle] = useState("Afterimage");
  const [year, setYear] = useState("2026");
  const [number, setNumber] = useState(3);
  return (
    <Iris.Joined
      columns="1fr 2fr 1fr"
      direction="responsive"
      style={{ maxWidth: "48rem" }}
    >
      <Iris.Cell rowSpan={2}>Print {number} of 12</Iris.Cell>
      <Iris.TextField
        direction="vertical"
        label="Title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <Iris.TextField
        direction="vertical"
        label="Year"
        value={year}
        onChange={(event) => setYear(event.target.value)}
      />
      <Iris.Joined span={2} equal>
        <Iris.Button
          disabled={number === 1}
          onClick={() => setNumber(number - 1)}
        >
          Previous
        </Iris.Button>
        <Iris.Button
          disabled={number === 12}
          onClick={() => setNumber(number + 1)}
        >
          Next
        </Iris.Button>
      </Iris.Joined>
      <Iris.Cell span="full" aria-live="polite">
        {title || "Untitled"}
        {year && `, ${year}`} · {number}/12
      </Iris.Cell>
    </Iris.Joined>
  );
}

export function ContactSheet() {
  const photos = [42, 12, 57, 106, 76, 133, 10, 237, 24, 63, 164, 108];
  const [selected, setSelected] = useState([57, 237]);
  return (
    <Iris.Joined
      columns="repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr))"
      size="small"
      style={{ maxWidth: "48rem" }}
    >
      <Iris.Cell span="full" aria-live="polite">
        Photos · {selected.length} of {photos.length} selected
      </Iris.Cell>
      {photos.map((id, i) => (
        <Iris.Toggle
          key={id}
          pressed={selected.includes(id)}
          onPressedChange={(pressed) =>
            setSelected(
              pressed ? [...selected, id] : selected.filter((n) => n !== id),
            )
          }
          style={{ flexDirection: "column", padding: "1rem" }}
        >
          <Iris.Image
            src={`https://picsum.photos/id/${id}/180/180`}
            alt=""
            width={90}
            height={90}
          />
          {String(i + 1).padStart(2, "0")}
        </Iris.Toggle>
      ))}
    </Iris.Joined>
  );
}

DimensionsForm.storyName = "Dimensions form";

ControlPanel.storyName = "Control panel";

ResponsiveEdition.storyName = "Responsive edition";

ContactSheet.storyName = "Contact sheet";

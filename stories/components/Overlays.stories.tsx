import { useState } from "react";
import * as Iris from "../../src";

export default {
  title: "Components/Overlays/Popovers and tooltips",
  id: "components-overlays",
};

export function Popover() {
  const [width, setWidth] = useState("210");
  const [height, setHeight] = useState("297");
  return (
    <Iris.Popover>
      <Iris.PopoverTrigger asChild>
        <Iris.Button>
          Paper · {width} × {height} mm <Iris.Icon name="down" />
        </Iris.Button>
      </Iris.PopoverTrigger>
      <Iris.PopoverContent aria-label="Paper">
        <Iris.Joined direction="vertical">
          <Iris.TextField
            label="Width"
            type="number"
            min={1}
            value={width}
            onChange={(e) => setWidth(e.target.value)}
          />
          <Iris.TextField
            label="Height"
            type="number"
            min={1}
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
          <Iris.PopoverClose asChild>
            <Iris.Button>Done</Iris.Button>
          </Iris.PopoverClose>
        </Iris.Joined>
      </Iris.PopoverContent>
    </Iris.Popover>
  );
}

export function PopoverTrigger() {
  return (
    <Iris.Popover>
      <Iris.PopoverTrigger asChild>
        <Iris.IconButton icon="more" label="Options" />
      </Iris.PopoverTrigger>
      <Iris.PopoverContent aria-label="Options">
        No changes pending.
      </Iris.PopoverContent>
    </Iris.Popover>
  );
}

export function PopoverContent() {
  return (
    <Iris.Popover>
      <Iris.PopoverTrigger asChild>
        <Iris.Button>Dimensions</Iris.Button>
      </Iris.PopoverTrigger>
      <Iris.PopoverContent aria-label="Dimensions" align="start" sideOffset={8}>
        210 × 297 mm
      </Iris.PopoverContent>
    </Iris.Popover>
  );
}

export function PopoverClose() {
  const [zoom, setZoom] = useState([50]);
  return (
    <Iris.Popover>
      <Iris.PopoverTrigger asChild>
        <Iris.Button>Scale</Iris.Button>
      </Iris.PopoverTrigger>
      <Iris.PopoverContent aria-label="Scale">
        <Iris.Joined direction="vertical">
          <Iris.Slider
            label="Zoom"
            value={zoom}
            onValueChange={setZoom}
            readout={zoom[0] + "%"}
          />
          <Iris.PopoverClose asChild>
            <Iris.Button>Done</Iris.Button>
          </Iris.PopoverClose>
        </Iris.Joined>
      </Iris.PopoverContent>
    </Iris.Popover>
  );
}

export function PopoverAnchor() {
  return (
    <Iris.Popover>
      <Iris.PopoverAnchor asChild>
        <Iris.Cell>Print 03</Iris.Cell>
      </Iris.PopoverAnchor>
      <Iris.PopoverTrigger asChild>
        <Iris.Button>View note</Iris.Button>
      </Iris.PopoverTrigger>
      <Iris.PopoverContent aria-label="View note" align="start">
        Signed on the reverse.
      </Iris.PopoverContent>
    </Iris.Popover>
  );
}

export function Tooltip() {
  return (
    <Iris.Tooltip content="Add to edition">
      <Iris.IconButton icon="plus" label="Add to edition" />
    </Iris.Tooltip>
  );
}

export function HoverCard() {
  return (
    <Iris.HoverCard>
      <Iris.HoverCardTrigger href="#work">First edition</Iris.HoverCardTrigger>
      <Iris.HoverCardContent>Signed and numbered, 2025</Iris.HoverCardContent>
    </Iris.HoverCard>
  );
}

export function HoverCardTrigger() {
  return (
    <Iris.HoverCard openDelay={100}>
      <Iris.HoverCardTrigger href="#work">
        Hover for details
      </Iris.HoverCardTrigger>
      <Iris.HoverCardContent>Ink on cotton paper</Iris.HoverCardContent>
    </Iris.HoverCard>
  );
}

export function HoverCardContent() {
  return (
    <Iris.HoverCard openDelay={100}>
      <Iris.HoverCardTrigger href="#work">Sheet sizes</Iris.HoverCardTrigger>
      <Iris.HoverCardContent sideOffset={8} align="start">
        <Iris.DefinitionList>
          <dt>A4</dt>
          <dd>210 × 297 mm</dd>
          <dt>A5</dt>
          <dd>148 × 210 mm</dd>
        </Iris.DefinitionList>
      </Iris.HoverCardContent>
    </Iris.HoverCard>
  );
}

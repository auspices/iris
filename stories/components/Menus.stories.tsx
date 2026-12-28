import { useState } from "react";
import * as Iris from "../../src";

export default { title: "Components/Menus/Dropdown", id: "components-menus" };

export function Menu() {
  const [copies, setCopies] = useState(1);
  return (
    <Iris.Menu>
      <Iris.MenuTrigger asChild>
        <Iris.Button>Copies ({copies})</Iris.Button>
      </Iris.MenuTrigger>
      <Iris.MenuContent>
        <Iris.MenuItem onSelect={() => setCopies(copies + 1)}>
          Add copy
        </Iris.MenuItem>
        <Iris.MenuItem
          disabled={copies === 1}
          onSelect={() => setCopies(copies - 1)}
        >
          Remove copy
        </Iris.MenuItem>
      </Iris.MenuContent>
    </Iris.Menu>
  );
}

export function MenuTrigger() {
  return (
    <Iris.Menu>
      <Iris.MenuTrigger asChild>
        <Iris.IconButton variant="floating" icon="more" label="File actions" />
      </Iris.MenuTrigger>
      <Iris.MenuContent>
        <Iris.MenuItem>Copy</Iris.MenuItem>
        <Iris.MenuItem disabled>Paste</Iris.MenuItem>
      </Iris.MenuContent>
    </Iris.Menu>
  );
}

export function MenuContent() {
  return (
    <Iris.Menu>
      <Iris.MenuTrigger asChild>
        <Iris.Button>File</Iris.Button>
      </Iris.MenuTrigger>
      <Iris.MenuContent align="end" sideOffset={8} size="medium">
        <Iris.MenuItem>Copy</Iris.MenuItem>
        <Iris.MenuItem disabled>Paste</Iris.MenuItem>
      </Iris.MenuContent>
    </Iris.Menu>
  );
}

export function MenuItem() {
  const [saved, setSaved] = useState(false);
  return (
    <Iris.Menu>
      <Iris.MenuTrigger asChild>
        <Iris.Button>{saved ? "Saved" : "File"}</Iris.Button>
      </Iris.MenuTrigger>
      <Iris.MenuContent>
        <Iris.MenuItem disabled={saved} onSelect={() => setSaved(true)}>
          Save
        </Iris.MenuItem>
      </Iris.MenuContent>
    </Iris.Menu>
  );
}

export function MenuCheckboxItem() {
  const [grid, setGrid] = useState(true);
  return (
    <Iris.Menu>
      <Iris.MenuTrigger asChild>
        <Iris.Button>View</Iris.Button>
      </Iris.MenuTrigger>
      <Iris.MenuContent>
        <Iris.MenuCheckboxItem
          checked={grid}
          onCheckedChange={(v) => setGrid(v === true)}
          onSelect={(e) => e.preventDefault()}
        >
          Show grid
        </Iris.MenuCheckboxItem>
      </Iris.MenuContent>
    </Iris.Menu>
  );
}

export function MenuRadioGroup() {
  const [format, setFormat] = useState("SVG");
  return (
    <Iris.Menu>
      <Iris.MenuTrigger asChild>
        <Iris.Button>{format}</Iris.Button>
      </Iris.MenuTrigger>
      <Iris.MenuContent>
        <Iris.MenuRadioGroup value={format} onValueChange={setFormat}>
          <Iris.MenuRadioItem value="PDF">PDF</Iris.MenuRadioItem>
          <Iris.MenuRadioItem value="SVG">SVG</Iris.MenuRadioItem>
        </Iris.MenuRadioGroup>
      </Iris.MenuContent>
    </Iris.Menu>
  );
}

export function MenuRadioItem() {
  const [zoom, setZoom] = useState("100");
  return (
    <Iris.Menu>
      <Iris.MenuTrigger asChild>
        <Iris.Button>{zoom}%</Iris.Button>
      </Iris.MenuTrigger>
      <Iris.MenuContent>
        <Iris.MenuRadioGroup value={zoom} onValueChange={setZoom}>
          {["50", "100", "200"].map((value) => (
            <Iris.MenuRadioItem value={value} key={value}>
              {value}%
            </Iris.MenuRadioItem>
          ))}
        </Iris.MenuRadioGroup>
      </Iris.MenuContent>
    </Iris.Menu>
  );
}

export function MenuGroup() {
  return (
    <Iris.Menu>
      <Iris.MenuTrigger asChild>
        <Iris.Button>Edit</Iris.Button>
      </Iris.MenuTrigger>
      <Iris.MenuContent>
        <Iris.MenuGroup aria-label="Clipboard">
          <Iris.MenuItem>Copy</Iris.MenuItem>
          <Iris.MenuItem disabled>Paste</Iris.MenuItem>
        </Iris.MenuGroup>
        <Iris.MenuSeparator />
        <Iris.MenuGroup aria-label="History">
          <Iris.MenuItem>Undo</Iris.MenuItem>
        </Iris.MenuGroup>
      </Iris.MenuContent>
    </Iris.Menu>
  );
}

export function MenuLabel() {
  return (
    <Iris.Menu>
      <Iris.MenuTrigger asChild>
        <Iris.Button>Format</Iris.Button>
      </Iris.MenuTrigger>
      <Iris.MenuContent>
        <Iris.MenuLabel>Export as</Iris.MenuLabel>
        <Iris.MenuItem>PDF</Iris.MenuItem>
        <Iris.MenuItem>PNG</Iris.MenuItem>
      </Iris.MenuContent>
    </Iris.Menu>
  );
}

export function MenuSeparator() {
  return (
    <Iris.Menu>
      <Iris.MenuTrigger asChild>
        <Iris.Button>File</Iris.Button>
      </Iris.MenuTrigger>
      <Iris.MenuContent>
        <Iris.MenuItem>Copy</Iris.MenuItem>
        <Iris.MenuItem disabled>Paste</Iris.MenuItem>
        <Iris.MenuSeparator />
        <Iris.MenuItem>Delete</Iris.MenuItem>
      </Iris.MenuContent>
    </Iris.Menu>
  );
}

export function Submenu() {
  const [angle, setAngle] = useState(0);
  return (
    <Iris.Stack>
      <Iris.Menu>
        <Iris.MenuTrigger asChild>
          <Iris.Button>Drawing</Iris.Button>
        </Iris.MenuTrigger>
        <Iris.MenuContent>
          <Iris.Submenu>
            <Iris.SubmenuTrigger>Rotate</Iris.SubmenuTrigger>
            <Iris.SubmenuContent>
              <Iris.MenuItem onSelect={() => setAngle(angle + 90)}>
                Clockwise
              </Iris.MenuItem>
              <Iris.MenuItem onSelect={() => setAngle(angle - 90)}>
                Counterclockwise
              </Iris.MenuItem>
            </Iris.SubmenuContent>
          </Iris.Submenu>
        </Iris.MenuContent>
      </Iris.Menu>
      <output>{angle}°</output>
    </Iris.Stack>
  );
}

export function SubmenuTrigger() {
  return (
    <Iris.Menu>
      <Iris.MenuTrigger asChild>
        <Iris.Button>View</Iris.Button>
      </Iris.MenuTrigger>
      <Iris.MenuContent>
        <Iris.Submenu>
          <Iris.SubmenuTrigger>Zoom</Iris.SubmenuTrigger>
          <Iris.SubmenuContent>
            <Iris.MenuItem>Fit</Iris.MenuItem>
            <Iris.MenuItem>100%</Iris.MenuItem>
          </Iris.SubmenuContent>
        </Iris.Submenu>
      </Iris.MenuContent>
    </Iris.Menu>
  );
}

export function SubmenuContent() {
  return (
    <Iris.Menu>
      <Iris.MenuTrigger asChild>
        <Iris.Button>Drawing</Iris.Button>
      </Iris.MenuTrigger>
      <Iris.MenuContent>
        <Iris.Submenu>
          <Iris.SubmenuTrigger>Export</Iris.SubmenuTrigger>
          <Iris.SubmenuContent sideOffset={4} size="small">
            <Iris.MenuItem>SVG</Iris.MenuItem>
            <Iris.MenuItem>PDF</Iris.MenuItem>
          </Iris.SubmenuContent>
        </Iris.Submenu>
      </Iris.MenuContent>
    </Iris.Menu>
  );
}

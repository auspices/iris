import { useEffect, useRef, useState } from "react";
import * as Iris from "../../src";

export default { title: "Foundations/Theme", id: "theme" };

export function Colors() {
  const tokens = {
    "--iris-primary": "Text, icons and filled tracks",
    "--iris-secondary": "Placeholders and supporting text",
    "--iris-tertiary": "Disabled controls and neutral toasts",
    "--iris-hint": "Highlighted menu items and file previews",
    "--iris-background": "Backgrounds of cells and panels",
    "--iris-border": "Outlines and separators",
    "--iris-accent": "Active switches",
    "--iris-focus": "Focus rings and active file selection",
    "--iris-danger": "Invalid fields, alerts and error toasts",
  };
  function Palette({ theme }: { theme: "light" | "dark" }) {
    const root = useRef<HTMLDivElement>(null);
    const [values, setValues] = useState<Record<string, string>>({});
    useEffect(() => {
      const style = getComputedStyle(root.current!);
      setValues(
        Object.fromEntries(
          Object.keys(tokens).map((name) => [
            name,
            style.getPropertyValue(name).trim(),
          ]),
        ),
      );
    }, []);
    return (
      <Iris.Surface ref={root} theme={theme} size="small">
        <Iris.Joined direction="vertical">
          <Iris.Cell>{theme === "light" ? "Light" : "Dark"}</Iris.Cell>
          {Object.entries(tokens).map(([name, description]) => (
            <Iris.Joined key={name}>
              <Iris.Cell
                aria-hidden="true"
                style={{ width: "3rem", background: `var(${name})` }}
              />
              <Iris.Cell style={{ display: "block", flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                  }}
                >
                  <Iris.Code>{name}</Iris.Code>
                  <Iris.Code>{values[name]}</Iris.Code>
                </div>
                {description}
              </Iris.Cell>
            </Iris.Joined>
          ))}
          <Iris.Cell>
            <Iris.Switch defaultChecked aria-label={theme + " notifications"} />
            Notifications
          </Iris.Cell>
          <Iris.TextField label="Email" placeholder="name@example.com" />
          <Iris.Joined equal>
            <Iris.Button disabled>Discard</Iris.Button>
            <Iris.Button>Save</Iris.Button>
          </Iris.Joined>
        </Iris.Joined>
      </Iris.Surface>
    );
  }
  return (
    <Iris.Stack style={{ maxWidth: "none" }}>
      <div>
        Set <Iris.Code>data-iris-theme</Iris.Code> on the document or use a
        local Surface. Without an override Iris follows the system.
      </div>
      <Iris.Grid minWidth="21rem">
        <Palette theme="light" />
        <Palette theme="dark" />
      </Iris.Grid>
    </Iris.Stack>
  );
}

export function TagColors() {
  const [label, setLabel] = useState("Drawing");
  return (
    <Iris.Stack>
      <div>
        Use neutral tags for metadata. For categories, the same label always
        produces the same color. Edit the label to try it.
      </div>
      <Iris.Joined direction="vertical">
        <Iris.Joined columns="max-content 1fr">
          <Iris.Label htmlFor="category">Category</Iris.Label>
          <Iris.Input
            id="category"
            value={label}
            onChange={(event) => setLabel(event.target.value)}
          />
        </Iris.Joined>
        {(["light", "dark"] as const).map((theme) => (
          <Iris.Surface key={theme} theme={theme}>
            <Iris.Cell style={{ flexWrap: "wrap" }}>
              <Iris.Tag tone="neutral">Draft</Iris.Tag>
              <Iris.Tag>{label || "Untitled"}</Iris.Tag>
            </Iris.Cell>
          </Iris.Surface>
        ))}
      </Iris.Joined>
    </Iris.Stack>
  );
}

export function TypeAndSpacing() {
  const [mono, setMono] = useState(false);
  const [size, setSize] = useState(16);
  const [px, setPx] = useState(16);
  const [py, setPy] = useState(8);
  return (
    <Iris.Stack>
      <div>
        Change the font and padding of one group. The values start at the medium
        desktop defaults with a 16px root.
      </div>
      <Iris.Joined direction="vertical" size="small">
        <Iris.Toggle pressed={mono} onPressedChange={setMono}>
          --iris-font · {mono ? "Monospace" : "System sans"}
        </Iris.Toggle>
        <Iris.Slider
          label="--iris-size · Type"
          min={12}
          max={24}
          value={[size]}
          readout={size + "px"}
          onValueChange={([v]) => setSize(v)}
        />
        <Iris.Slider
          label="--iris-px · Horizontal padding"
          max={32}
          value={[px]}
          readout={px + "px"}
          onValueChange={([v]) => setPx(v)}
        />
        <Iris.Slider
          label="--iris-py · Vertical padding"
          max={24}
          value={[py]}
          readout={py + "px"}
          onValueChange={([v]) => setPy(v)}
        />
      </Iris.Joined>
      <Iris.Joined
        direction="vertical"
        style={
          {
            "--iris-font": mono ? "ui-monospace, monospace" : "inherit",
            "--iris-size": size + "px",
            "--iris-px": px + "px",
            "--iris-py": py + "px",
          } as React.CSSProperties
        }
      >
        <Iris.Cell>Photo archive</Iris.Cell>
        <Iris.Joined>
          <Iris.Input defaultValue="Canal.jpg" aria-label="Filename" />
          <Iris.Button
            onClick={() => {
              setMono(false);
              setSize(16);
              setPx(16);
              setPy(8);
            }}
          >
            Reset
          </Iris.Button>
        </Iris.Joined>
      </Iris.Joined>
      <div>
        Set these variables on a parent to change all its children. A nested
        size resets the dimensions and keeps the font family.
      </div>
    </Iris.Stack>
  );
}

export function ControlSizes() {
  const sizes = ["xsmall", "small", "medium", "large"] as const;
  return (
    <Iris.Stack>
      <div>
        <Iris.Code>--iris-control</Iris.Code> sets switch height and radio
        diameter. Checkboxes are capped at 1.25em. The switch calculates its own{" "}
        <Iris.Code>--iris-thumb-size</Iris.Code> by subtracting 6px for the
        outline and padding.
      </div>
      <div>
        <Iris.Code>--iris-clear-size</Iris.Code> sets the diameter of the clear
        button. Type in an empty field to bring it back.
      </div>
      <Iris.Joined direction="vertical">
        {sizes.map((size, i) => (
          <Iris.Joined key={size} size={size} columns="1fr auto">
            <Iris.Cell>{size}</Iris.Cell>
            <Iris.Cell>
              <Iris.Checkbox defaultChecked aria-label={size + " checkbox"} />
              <Iris.Switch defaultChecked aria-label={size + " switch"} />
            </Iris.Cell>
            <Iris.Joined span="full">
              <Iris.ClearableInput
                defaultValue="Search"
                aria-label={size + " search"}
              />
              <Iris.Cell size="small">
                Control {[16, 18, 22, 24][i]} · Clear {i < 2 ? 16 : 24}
              </Iris.Cell>
            </Iris.Joined>
          </Iris.Joined>
        ))}
      </Iris.Joined>
      <div>
        Dimensions are in pixels at a 16px root. Below 48em the type gets
        smaller for small, medium and large. Control dimensions stay the same.
      </div>
    </Iris.Stack>
  );
}

export function FieldWidths() {
  const [label, setLabel] = useState(30);
  const [split, setSplit] = useState(25);
  return (
    <Iris.Stack>
      <div>
        <Iris.Code>--iris-label-width</Iris.Code> sets the starting width for
        horizontal labels. TextField, SelectField and TextAreaField share a
        column in a vertical Joined. It starts at 30% and grows to fit the
        widest label, up to half the row.
      </div>
      <Iris.Joined
        direction="vertical"
        size="large"
        style={{ "--iris-label-width": label + "%" } as React.CSSProperties}
      >
        <Iris.Slider
          label="Label width"
          min={20}
          max={50}
          readout={label + "%"}
          value={[label]}
          onValueChange={([v]) => setLabel(v)}
        />
        <Iris.TextField label="Title" defaultValue="Canal" />
        <Iris.SelectField
          label="Visibility"
          defaultValue="public"
          options={[
            { label: "Public", value: "public" },
            { label: "Private", value: "private" },
          ]}
        />
        <Iris.TextAreaField
          label="Notes"
          direction="horizontal"
          rows={2}
          description="Visible to editors only."
        />
      </Iris.Joined>
      <div>
        <Iris.Code>--iris-split</Iris.Code> sets the first column of a
        horizontal Split. It starts at 25%. The second column fills the rest.
      </div>
      <Iris.Joined
        direction="vertical"
        style={{ "--iris-split": split + "%" } as React.CSSProperties}
      >
        <Iris.Slider
          label="First column"
          min={20}
          max={65}
          readout={split + "%"}
          value={[split]}
          onValueChange={([v]) => setSplit(v)}
        />
        <Iris.Split>
          <Iris.Cell>File</Iris.Cell>
          <Iris.Cell>Canal.jpg</Iris.Cell>
        </Iris.Split>
      </Iris.Joined>
    </Iris.Stack>
  );
}

export function FileSelection() {
  const [files, setFiles] = useState(["42"]);
  return (
    <Iris.Stack>
      <div>
        Select a photo. The filename and keyboard focus ring share{" "}
        <Iris.Code>--iris-focus</Iris.Code>. Tab out of the grid to see the
        selection switch to <Iris.Code>--iris-hint</Iris.Code>.
      </div>
      <Iris.FileGrid
        aria-label="Photos"
        value={files}
        onValueChange={setFiles}
        files={[42, 12, 57].map((id) => ({
          id: String(id),
          label: `Photo ${id}.jpg`,
          children: (
            <Iris.Image
              src={`https://picsum.photos/id/${id}/300/300`}
              width={300}
              height={300}
              alt=""
            />
          ),
        }))}
      />
      <Iris.Joined columns="1fr auto" size="small">
        <Iris.Cell aria-live="polite">{files.length} selected</Iris.Cell>
        <Iris.Button disabled={!files.length} onClick={() => setFiles([])}>
          Clear selection
        </Iris.Button>
      </Iris.Joined>
    </Iris.Stack>
  );
}

export function OverlayLayers() {
  const [layer, setLayer] = useState(1000);
  const [open, setOpen] = useState(false);
  return (
    <Iris.ToastProvider>
      <Iris.Stack>
        <style>{`:root { --iris-z-index: ${layer}; }`}</style>
        <div>
          <Iris.Code>--iris-z-index</Iris.Code> sets the starting layer for
          menus, popovers, dialogs and their backdrops. The default is 1000.
          Toasts sit one level above.
        </div>
        <Iris.Joined direction="vertical">
          <Iris.Joined equal>
            {[1000, 2000].map((n) => (
              <Iris.Button
                key={n}
                aria-pressed={layer === n}
                onClick={() => setLayer(n)}
              >
                {n}
              </Iris.Button>
            ))}
          </Iris.Joined>
          <Iris.Dialog>
            <Iris.DialogTrigger asChild>
              <Iris.Button>Open dialog · {layer}</Iris.Button>
            </Iris.DialogTrigger>
            <Iris.DialogContent>
              <Iris.DialogTitle>Layer {layer}</Iris.DialogTitle>
              <Iris.DialogDescription>
                Show an error above the backdrop.
              </Iris.DialogDescription>
              <Iris.Button onClick={() => setOpen(true)}>
                Show toast · {layer + 1}
              </Iris.Button>
              <Iris.DialogClose asChild>
                <Iris.Button>Close</Iris.Button>
              </Iris.DialogClose>
            </Iris.DialogContent>
          </Iris.Dialog>
        </Iris.Joined>
        <div>
          Set the variable on the document so content rendered in a portal
          inherits it. A local override on the trigger stays inside that branch.
        </div>
      </Iris.Stack>
      <Iris.Toast open={open} onOpenChange={setOpen} data-tone="error">
        <Iris.ToastTitle>Upload failed · {layer + 1}</Iris.ToastTitle>
      </Iris.Toast>
      <Iris.ToastViewport />
    </Iris.ToastProvider>
  );
}

TypeAndSpacing.storyName = "Type and spacing";

ControlSizes.storyName = "Control sizes";

FieldWidths.storyName = "Field widths";

FileSelection.storyName = "File selection";

TagColors.storyName = "Tag colors";

OverlayLayers.storyName = "Overlay layers";

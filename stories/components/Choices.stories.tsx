import { useState } from "react";
import * as Iris from "../../src";

export default { title: "Components/Forms/Choices", id: "components-choices" };

export function Checkbox() {
  const layers = ["Drawing", "Guides"];
  const [selected, setSelected] = useState(["Drawing"]);
  return (
    <Iris.Stack gap="small">
      <label>
        <Iris.Checkbox
          checked={
            selected.length === 0
              ? false
              : selected.length === layers.length
                ? true
                : "indeterminate"
          }
          onCheckedChange={(checked) => setSelected(checked ? layers : [])}
        />{" "}
        All layers
      </label>
      {layers.map((layer) => (
        <label key={layer}>
          <Iris.Checkbox
            name="layers"
            value={layer}
            checked={selected.includes(layer)}
            onCheckedChange={(checked) =>
              setSelected(
                checked
                  ? [...selected, layer]
                  : selected.filter((item) => item !== layer),
              )
            }
          />{" "}
          {layer}
        </label>
      ))}
      <label>
        <Iris.Checkbox disabled defaultChecked /> Paper
      </label>
    </Iris.Stack>
  );
}

export function Switch() {
  return (
    <label>
      <Iris.Switch name="invert" /> Invert
    </label>
  );
}

export function RadioGroup() {
  return (
    <Iris.RadioGroup name="paper" aria-label="Paper" defaultValue="A4">
      {["A4", "A5", "Letter"].map((paper) => (
        <label key={paper}>
          <Iris.RadioButton value={paper} /> {paper}
        </label>
      ))}
    </Iris.RadioGroup>
  );
}

export function RadioButton() {
  return (
    <Iris.RadioGroup defaultValue="single" aria-label="Sides">
      <label>
        <Iris.RadioButton value="single" /> Single-sided
      </label>
      <label>
        <Iris.RadioButton value="double" disabled /> Double-sided
      </label>
    </Iris.RadioGroup>
  );
}

export function Select() {
  return (
    <Iris.Select
      name="format"
      aria-label="Format"
      defaultValue="svg"
      options={[
        { value: "svg", label: "SVG" },
        { value: "png", label: "PNG" },
        { value: "tiff", label: "TIFF", disabled: true },
      ]}
    />
  );
}

export function SelectField() {
  const [state, setState] = useState("");
  return (
    <form>
      <Iris.SelectField
        name="state"
        label="Visibility"
        size="large"
        placeholder="Choose"
        value={state}
        onValueChange={setState}
        options={[
          { label: "Public", value: "public" },
          { label: "Unlisted", value: "unlisted" },
        ]}
        error={!state && "Choose a visibility."}
      />
    </form>
  );
}

export function MultiSelect() {
  const [types, setTypes] = useState(["Print"]);
  return (
    <Iris.Stack>
      <Iris.MultiSelect
        label="Media"
        value={types}
        onValueChange={setTypes}
        options={["Print", "Drawing", "Film"].map((value) => ({
          label: value,
          value,
        }))}
      />
      <output>{types.join(", ") || "None"}</output>
    </Iris.Stack>
  );
}

export function Slider() {
  const [opacity, setOpacity] = useState([65]);
  return (
    <Iris.Slider
      label="Opacity"
      value={opacity}
      onValueChange={setOpacity}
      readout={opacity[0] + "%"}
    />
  );
}

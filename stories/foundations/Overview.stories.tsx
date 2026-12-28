import { Page } from "../Page";
import { useState, type ReactNode } from "react";
import {
  Button,
  TextField,
  Joined,
  Slider,
  Stack,
  Select,
  RadioButton,
  RadioGroup,
  Checkbox,
  Switch,
  Toggle,
  ToggleGroup,
  ToggleItem,
  UploadProgress,
  Label,
} from "../../src";
import { Actions, Questions, Sections, formats } from "../shared";

export default { title: "Foundations/Overview", id: "iris" };

function Sample({
  title,
  index,
  children,
}: {
  title: string;
  index: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2>
        {title}
        <span>{index}</span>
      </h2>
      {children}
    </section>
  );
}

export function Overview() {
  const [value, setValue] = useState([64]);
  return (
    <Page>
      <div className="specimens">
        <Sample title="Buttons" index="01">
          <Stack>
            <Joined equal>
              <Button
                onClick={() => setValue([Math.floor(Math.random() * 101)])}
              >
                Randomize
              </Button>
              <Toggle defaultPressed>Toggle</Toggle>
              <Button disabled>Disabled</Button>
            </Joined>
            <Stack direction="horizontal" gap="small" wrap>
              <Button size="small" onClick={() => setValue([64])}>
                Reset
              </Button>
              <ToggleGroup
                type="multiple"
                defaultValue={["left"]}
                aria-label="Margins"
              >
                {["Left", "Center", "Right"].map((text) => (
                  <ToggleItem
                    size="small"
                    key={text}
                    value={text.toLowerCase()}
                  >
                    {text}
                  </ToggleItem>
                ))}
              </ToggleGroup>
            </Stack>
          </Stack>
        </Sample>
        <Sample title="Fields" index="02">
          <Joined direction="vertical">
            <TextField label="Title" placeholder="Untitled" />
            <Joined>
              <Label htmlFor="format" style={{ width: "30%" }}>
                Format
              </Label>
              <Select
                id="format"
                className="grow"
                options={formats}
                defaultValue="svg"
              />
            </Joined>
          </Joined>
        </Sample>
        <Sample title="Selection" index="03">
          <div className="choices">
            <label>
              <Checkbox defaultChecked />
              Grid
            </label>
            <label>
              <Switch />
              Guides
            </label>
            <RadioGroup
              aria-label="Orientation"
              className="choices"
              defaultValue="portrait"
            >
              <label>
                <RadioButton value="portrait" />
                Portrait
              </label>
              <label>
                <RadioButton value="landscape" />
                Landscape
              </label>
            </RadioGroup>
          </div>
        </Sample>
        <Sample title="Slider" index="04">
          <Slider
            label="Opacity"
            readout={value[0] + "%"}
            value={value}
            onValueChange={setValue}
          />
        </Sample>
        <Sample title="Tabs" index="05">
          <Sections />
        </Sample>
        <Sample title="Accordion" index="06">
          <Questions />
        </Sample>
        <Sample title="Overlays" index="07">
          <Actions />
        </Sample>
        <Sample title="Feedback" index="08">
          <UploadProgress label="Drawing.svg" value={value[0]} />
        </Sample>
      </div>
    </Page>
  );
}

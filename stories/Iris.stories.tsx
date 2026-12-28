import { Figure } from "./Figure";
import { useState, useEffect, type ReactNode } from "react";
import {
  Button,
  ThemeSwitch,
  type Theme,
  ButtonLink,
  TextField,
  Cell,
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
  Dialog,
  DialogContent,
  DialogClose,
  DialogDescription,
  DialogTrigger,
  DialogTitle,
} from "../src";
import { Actions, Questions, Sections, formats } from "./examples";

export default { title: "Iris" };

function Page({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("system");
  useEffect(() => {
    document.documentElement.dataset.irisTheme = theme;
    return () => {
      delete document.documentElement.dataset.irisTheme;
    };
  }, [theme]);
  return (
    <main className="catalog">
      <header>
        <h1>
          <svg
            width="52"
            height="52"
            viewBox="-200 -200 400 400"
            aria-hidden="true"
          >
            <Figure count={24} width={6} />
          </svg>
          Iris <code>@auspices/iris</code>
        </h1>
        <ThemeSwitch value={theme} onValueChange={setTheme} />
      </header>
      {children}
    </main>
  );
}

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

export function Plotter() {
  const [count, setCount] = useState(48);
  const [offset, setOffset] = useState(24);
  const [shape, setShape] = useState("ellipse");
  const [invert, setInvert] = useState(false);
  const [name, setName] = useState("Iris");
  const [url, setUrl] = useState("");
  return (
    <Page>
      <div className="frame">
        <svg
          id="print"
          className="plot"
          role="img"
          aria-label="Geometric drawing"
          viewBox="-240 -240 480 480"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="-240"
            y="-240"
            width="480"
            height="480"
            fill={invert ? "black" : "white"}
          />
          <Figure
            shape={shape}
            count={count}
            offset={offset}
            width={0.8}
            ink={invert ? "white" : "black"}
          />
        </svg>
        <Joined direction="vertical">
          <TextField
            label="Title"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <ToggleGroup
            aria-label="Shape"
            value={shape}
            type="single"
            onValueChange={(v) => v && setShape(v)}
          >
            <ToggleItem className="grow" value="ellipse">
              Ellipse
            </ToggleItem>
            <ToggleItem className="grow" value="rectangle">
              Rectangle
            </ToggleItem>
          </ToggleGroup>
          <Slider
            readout={count}
            label="Copies"
            min={3}
            max={100}
            value={[count]}
            onValueChange={([v]) => setCount(v)}
          />
          <Slider
            readout={offset}
            label="Offset"
            min={0}
            max={54}
            value={[offset]}
            onValueChange={([v]) => setOffset(v)}
          />
          <Cell className="spread">
            <label htmlFor="invert">Invert</label>
            <Switch id="invert" checked={invert} onCheckedChange={setInvert} />
          </Cell>
          <Joined equal>
            <Button
              onClick={() => {
                setCount(48);
                setShape("ellipse");
                setOffset(24);
                setInvert(false);
                setName("Iris");
              }}
            >
              Reset
            </Button>
            <Dialog
              onOpenChange={(open) => {
                if (open)
                  setUrl(
                    "data:image/svg+xml;charset=utf-8," +
                      encodeURIComponent(
                        document.getElementById("print")!.outerHTML,
                      ),
                  );
              }}
            >
              <DialogTrigger asChild>
                <Button>Export…</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogTitle>Export drawing</DialogTitle>
                <DialogDescription>
                  {name || "Untitled"} · {count} paths
                </DialogDescription>
                <Joined equal>
                  <DialogClose asChild>
                    <Button>Cancel</Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <ButtonLink
                      href={url}
                      download={(name || "Untitled") + ".svg"}
                    >
                      Save SVG
                    </ButtonLink>
                  </DialogClose>
                </Joined>
              </DialogContent>
            </Dialog>
          </Joined>
        </Joined>
      </div>
    </Page>
  );
}

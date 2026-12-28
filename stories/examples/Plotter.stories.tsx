import { Page } from "../Page";
import { Figure } from "../Figure";
import { useState } from "react";
import {
  Button,
  ButtonLink,
  TextField,
  Cell,
  Joined,
  Slider,
  Switch,
  ToggleGroup,
  ToggleItem,
  Dialog,
  DialogContent,
  DialogClose,
  DialogDescription,
  DialogTrigger,
  DialogTitle,
} from "../../src";

export default { title: "Examples/Plotter", id: "iris" };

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

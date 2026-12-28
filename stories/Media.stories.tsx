import { useState } from "react";
import {
  Button,
  Avatar,
  AspectRatio,
  FileGrid,
  Image,
  Placeholder,
  Stack,
  Grid,
} from "../src";
export default { title: "Media" };

function print(n: number, transparent = false) {
  const rings = Array.from(
    { length: 24 },
    (_, i) =>
      '<ellipse rx="' +
      (n + 4) +
      '" ry="38" cx="50" cy="50" transform="rotate(' +
      i * 7.5 +
      ' 50 50)"/>',
  );
  return (
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 100 100"><rect width="100" height="100" fill="' +
        (transparent ? "none" : "white") +
        '"/><g stroke="black" stroke-width=".28" fill="none">' +
        rings.join("") +
        "</g></svg>",
    )
  );
}

export function Images() {
  return (
    <Stack>
      <Grid minWidth="8rem">
        <AspectRatio>
          <Image
            src={print(2)}
            alt="Study I"
            width={300}
            height={300}
            indicator
          />
        </AspectRatio>
        <AspectRatio>
          <Image
            src={print(16)}
            srcSet={print(16) + " 1x, " + print(16) + " 2x"}
            alt="Study II"
            placeholder={print(12)}
          />
        </AspectRatio>
        <AspectRatio>
          <Placeholder style={{ height: "100%" }} />
        </AspectRatio>
      </Grid>
      <Stack direction="horizontal">
        <Avatar src={print(6)} alt="Iris" fallback="I" />
        <Avatar alt="Auspices" fallback="A" />
      </Stack>
    </Stack>
  );
}

export function Files() {
  const [files, setFiles] = useState(["2"]);
  return (
    <Stack>
      <FileGrid
        aria-label="Prints"
        value={files}
        onValueChange={setFiles}
        files={[2, 6, 10, 14, 18, 22, 26, 30].map((n, i) => ({
          id: String(i),
          label:
            i === 2
              ? "Study 3 — concentric forms.svg"
              : "Study " + (i + 1) + ".svg",
          meta: "300 × 300",
          children: (
            <Image className="file-study" alt="" src={print(n, true)} />
          ),
        }))}
      />
      <Stack direction="horizontal">
        <output>{files.length} selected</output>
        <Button
          size="small"
          disabled={!files.length}
          onClick={() => setFiles([])}
        >
          Clear selection
        </Button>
      </Stack>
    </Stack>
  );
}

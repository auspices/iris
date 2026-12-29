import { useState } from "react";
import {
  Button,
  Avatar,
  AspectRatio,
  FileGrid,
  FileLink,
  FileTile,
  Image,
  Placeholder,
  Stack,
  Grid,
} from "../../src";
export default { title: "Patterns/Content and media", id: "media" };

export function Images() {
  return (
    <Stack>
      <Grid minWidth="8rem">
        <AspectRatio>
          <Image
            src="https://picsum.photos/id/42/300/300"
            alt="Coffee on a café table"
            width={300}
            height={300}
            indicator
          />
        </AspectRatio>
        <AspectRatio>
          <Image
            src="https://picsum.photos/id/76/300/300"
            srcSet="https://picsum.photos/id/76/300/300 1x, https://picsum.photos/id/76/600/600 2x"
            alt="Bicycle outside a wooden shed"
            width={300}
            height={300}
            placeholder="data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAADQAQCdASoMAAkAAwBSJaQAAud+bL2GAAD+97FxyZ2ud/VSi9TZHxic+LtE1UKgAAA="
          />
        </AspectRatio>
        <AspectRatio>
          <Placeholder style={{ height: "100%" }} />
        </AspectRatio>
      </Grid>
      <Stack direction="horizontal">
        <Avatar
          src="https://picsum.photos/id/237/96/96"
          alt="Black dog"
          fallback="B"
        />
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
        files={[42, 12, 57, 106, 76, 133, 10, 237].map((n, i) => ({
          id: String(i),
          label:
            i === 2 ? "Study 3 — city street.jpg" : "Study " + (i + 1) + ".jpg",
          meta: "300 × 300",
          children: (
            <Image
              alt=""
              src={`https://picsum.photos/id/${n}/300/300`}
              width={300}
              height={300}
            />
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

Files.storyName = "File selection";

Images.storyName = "Image loading";

export function FilePreviews() {
  return (
    <Grid minWidth="8rem">
      <FileTile label="Portrait.jpg" meta="100 × 400">
        <Image
          src="https://picsum.photos/id/64/100/400"
          width={100}
          height={400}
          alt=""
        />
      </FileTile>
      <FileLink href="#landscape" label="Landscape.jpg" meta="400 × 100">
        <Image
          src="https://picsum.photos/id/10/400/100"
          width={400}
          height={100}
          alt=""
        />
      </FileLink>
      <FileTile label="Icon.png" meta="32 × 32">
        <img
          src="https://picsum.photos/id/42/32/32"
          width={32}
          height={32}
          alt=""
        />
      </FileTile>
      <FileTile label="Missing.jpg">
        <Placeholder />
      </FileTile>
    </Grid>
  );
}

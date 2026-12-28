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
            placeholder="https://picsum.photos/id/76/30/30?blur"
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

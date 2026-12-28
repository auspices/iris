import {
  Cell,
  Joined,
  Stack,
  Grid,
  Button,
  Truncate,
  Separator,
  Input,
} from "../../src";

export default { title: "Patterns/Layout", id: "layout" };
export function SharedBorders() {
  return (
    <Joined direction="vertical">
      <Cell>Dimensions</Cell>
      <Joined>
        <Cell>Width</Cell>
        <Input aria-label="Width" type="number" defaultValue={210} />
        <Cell>mm</Cell>
      </Joined>
      <Joined>
        <Cell>Height</Cell>
        <Input aria-label="Height" type="number" defaultValue={297} />
        <Cell>mm</Cell>
      </Joined>
      <Joined equal>
        <Button>Cancel</Button>
        <Button>Save</Button>
      </Joined>
    </Joined>
  );
}
export function Spacing() {
  return (
    <Stack gap="large">
      <Stack direction="horizontal" wrap>
        <Cell>One</Cell>
        <Cell>Two</Cell>
        <Cell>Three</Cell>
      </Stack>
      <Separator />
      <Cell>
        <Truncate>
          A way to hide something by expanding internal space. A way to hide
          something by expanding internal space.
        </Truncate>
      </Cell>
    </Stack>
  );
}
export function ResponsiveGrid() {
  return (
    <Grid>
      {Array.from({ length: 12 }, (_, i) => (
        <Cell key={i}>{i + 1}</Cell>
      ))}
    </Grid>
  );
}

SharedBorders.storyName = "Shared borders";

ResponsiveGrid.storyName = "Responsive grid";

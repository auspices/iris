import {
  Cell,
  DefinitionList,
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

export function NestedDefinitions() {
  return (
    <DefinitionList
      size="small"
      aria-label="Work details"
      style={{ maxWidth: "26rem" }}
      definitions={[
        { term: "Title", definition: "Study" },
        { term: "Artist", definition: "Alex Lee", href: "#artist" },
        {
          term: "Dimensions",
          definitions: [
            { term: "cm", definition: "21 × 29.7" },
            { term: "in", definition: "8.27 × 11.69" },
          ],
        },
        { term: "Proofs", definition: 0 },
        { term: "Notes", definition: null },
        { term: "History", definitions: [{ term: "Sale", definition: null }] },
        { term: "Actions", definition: <Button>Save</Button> },
      ]}
    />
  );
}

import { Stack, Joined, Button, Input, Cell, Select } from "../../src";
import { formats } from "../shared";

export default { title: "Foundations/Sizing", id: "iris-sizing" };

export function Scale() {
  return (
    <Stack gap="large">
      {(["xsmall", "small", "medium", "large"] as const).map((size) => (
        <Joined key={size} size={size} direction="vertical">
          <Cell>{size}</Cell>
          <Joined direction="responsive">
            <Input aria-label={size + " title"} placeholder="Untitled" />
            <Select
              size={size}
              aria-label={size + " format"}
              defaultValue="svg"
              options={formats}
            />
            <Button>Export</Button>
          </Joined>
        </Joined>
      ))}
    </Stack>
  );
}

Scale.storyName = "Sizing";

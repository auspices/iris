import {
  Button,
  ButtonLink,
  Toggle,
  ToggleGroup,
  ToggleItem,
  Stack,
  Joined,
} from "../../src";

export default { title: "Patterns/Actions", id: "forms" };

export function Buttons() {
  return (
    <Stack>
      <Joined>
        <Button>Button</Button>
        <Button disabled>Disabled</Button>
        <ButtonLink href="#small">Link</ButtonLink>
      </Joined>
      <Joined id="small">
        <Button size="small">Small</Button>
        <Toggle size="small" defaultPressed>
          Toggle
        </Toggle>
      </Joined>
      <ToggleGroup type="multiple" aria-label="Style">
        <ToggleItem value="bold">Bold</ToggleItem>
        <ToggleItem value="italic">Italic</ToggleItem>
      </ToggleGroup>
    </Stack>
  );
}

Buttons.storyName = "Buttons and toggles";

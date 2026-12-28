import {
  Stack,
  Joined,
  Button,
  ButtonLink,
  Input,
  Cell,
  Select,
  Table,
  DefinitionList,
  TextField,
} from "../src";
import { formats } from "./examples";
export default { title: "Iris/Sizing" };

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

export function Archive() {
  return (
    <Stack size="small" gap="large">
      <Joined direction="vertical">
        <Joined direction="responsive" equal>
          <ButtonLink href="#works">Works</ButtonLink>
          <ButtonLink href="#exhibitions">Exhibitions</ButtonLink>
          <ButtonLink href="#information">Information</ButtonLink>
        </Joined>
        <TextField type="search" label="Search" placeholder="Title or year" />
      </Joined>
      <DefinitionList id="information">
        <dt>Title</dt>
        <dd>Untitled (Study)</dd>
        <dt>Medium</dt>
        <dd>Ink on paper</dd>
        <dt>Dimensions</dt>
        <dd>210 × 297 mm</dd>
      </DefinitionList>
      <Table id="works">
        <thead>
          <tr>
            <th>Title</th>
            <th>Year</th>
            <th>Edition</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Study I</td>
            <td>2024</td>
            <td>1 of 10</td>
          </tr>
          <tr>
            <td>Study II</td>
            <td>2025</td>
            <td>1 of 25</td>
          </tr>
        </tbody>
      </Table>
      <Cell id="exhibitions" size="medium">
        Exhibitions
      </Cell>
    </Stack>
  );
}

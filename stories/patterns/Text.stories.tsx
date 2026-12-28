import {
  Surface,
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
  ScrollArea,
  Stack,
  Cell,
  Joined,
  Split,
  Code,
  Tag,
  Prose,
} from "../../src";

export default { title: "Patterns/Content and media", id: "composition" };

export function Text() {
  return (
    <Stack>
      <Prose>
        <h2>Untitled (Study)</h2>
        <p>
          A drawing from the{" "}
          <HoverCard>
            <HoverCardTrigger href="#edition">first edition</HoverCardTrigger>
            <HoverCardContent>Signed and numbered, 2025</HoverCardContent>
          </HoverCard>{" "}
          of 25.
        </p>
        <blockquote>Ink on paper</blockquote>
      </Prose>
      <Surface theme="dark">
        <Split>
          <Cell>File</Cell>
          <Cell>
            <Code>Study.svg</Code>
          </Cell>
        </Split>
      </Surface>
      <Stack direction="horizontal">
        <Tag label="Drawing" />
        <Tag label="Print">
          <a href="#print">Print</a>
        </Tag>
      </Stack>
      <ScrollArea aria-label="Editions" style={{ height: 160 }}>
        <Joined direction="vertical">
          {Array.from({ length: 25 }, (_, i) => (
            <Cell key={i}>Edition {i + 1}</Cell>
          ))}
        </Joined>
      </ScrollArea>
    </Stack>
  );
}

Text.storyName = "Prose and tags";

import { useState } from "react";
import { CopyIcon } from "@phosphor-icons/react/dist/csr/Copy";
import { DownloadSimpleIcon } from "@phosphor-icons/react/dist/csr/DownloadSimple";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlass";
import { PencilSimpleIcon } from "@phosphor-icons/react/dist/csr/PencilSimple";
import { TrashIcon } from "@phosphor-icons/react/dist/csr/Trash";
import {
  Surface,
  ActionLabel,
  ActionList,
  ActionItem,
  MenuBar,
  MenuBarTrigger,
  MenuBarContent,
  MenuBarMenu,
  MenuBarItem,
  Toolbar,
  ToolbarToggleItem,
  ToolbarToggleGroup,
  ToolbarButton,
  ToolbarLink,
  NavigationMenu,
  NavigationTrigger,
  NavigationContent,
  NavigationItem,
  NavigationList,
  NavigationLink,
  DirectionProvider,
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
  Menu,
  MenuTrigger,
  MenuContent,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuLabel,
  MenuItem,
  ScrollArea,
  Stack,
  Cell,
  Button,
  AccessibleIcon,
  Icon,
  VisuallyHidden,
  IconButton,
  Joined,
  Split,
  Code,
  Tag,
  Prose,
  PlainButton,
  Portal,
  Slot,
} from "../src";

export default { title: "Composition" };

export function Panels() {
  const [choice, setChoice] = useState("Print");
  const [format, setFormat] = useState("PDF");
  return (
    <Stack>
      <ActionList aria-label="File actions">
        <ActionLabel>File</ActionLabel>
        {["Print", "Duplicate", "Rename"].map((action) => (
          <ActionItem key={action} onClick={() => setChoice(action)}>
            {action}
          </ActionItem>
        ))}
      </ActionList>
      <div>
        <Menu>
          <MenuTrigger asChild>
            <Button>Format</Button>
          </MenuTrigger>
          <MenuContent>
            <MenuLabel>Export as</MenuLabel>
            <MenuRadioGroup value={format} onValueChange={setFormat}>
              <MenuRadioItem value="PDF">PDF</MenuRadioItem>
              <MenuRadioItem value="SVG">SVG</MenuRadioItem>
            </MenuRadioGroup>
            <MenuSeparator />
            <MenuItem onSelect={() => setChoice("Export")}>Export</MenuItem>
          </MenuContent>
        </Menu>
      </div>
      <output>
        {choice} · {format}
      </output>
    </Stack>
  );
}

export function Toolbars() {
  const [result, setResult] = useState("");
  return (
    <Stack>
      <MenuBar>
        {Object.entries({
          File: ["New", "Save", "Print"],
          Edit: ["Undo", "Redo"],
          View: ["Grid", "List"],
        }).map(([name, items]) => (
          <MenuBarMenu key={name}>
            <MenuBarTrigger>{name}</MenuBarTrigger>
            <MenuBarContent>
              {items.map((action) => (
                <MenuBarItem key={action} onSelect={() => setResult(action)}>
                  {action}
                </MenuBarItem>
              ))}
            </MenuBarContent>
          </MenuBarMenu>
        ))}
      </MenuBar>
      <Toolbar aria-label="Text style" size="small">
        <ToolbarButton onClick={() => setResult("Added")}>
          <AccessibleIcon label="Add">
            <Icon name="plus" />
          </AccessibleIcon>
        </ToolbarButton>
        <ToolbarToggleGroup type="multiple" aria-label="Formatting">
          <ToolbarToggleItem value="bold">Bold</ToolbarToggleItem>
          <ToolbarToggleItem value="italic">Italic</ToolbarToggleItem>
        </ToolbarToggleGroup>
        <ToolbarLink href="#result">Result</ToolbarLink>
      </Toolbar>
      <output id="result">{result}</output>
    </Stack>
  );
}
export function SiteNavigation() {
  return (
    <NavigationMenu aria-label="Archive">
      <NavigationList>
        <NavigationItem>
          <NavigationTrigger>Works</NavigationTrigger>
          <NavigationContent>
            <NavigationLink href="#drawings">Drawings</NavigationLink>
            <NavigationLink href="#websites">Websites</NavigationLink>
          </NavigationContent>
        </NavigationItem>
        <NavigationItem>
          <NavigationLink href="#info">Information</NavigationLink>
        </NavigationItem>
      </NavigationList>
    </NavigationMenu>
  );
}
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
export function Icons() {
  const [icon, setIcon] = useState("");
  const actions = {
    Search: MagnifyingGlassIcon,
    Edit: PencilSimpleIcon,
    Copy: CopyIcon,
    Download: DownloadSimpleIcon,
    Delete: TrashIcon,
  };
  return (
    <Stack>
      {(["medium", "small"] as const).map((size) => (
        <Joined size={size} key={size}>
          {Object.entries(actions).map(([label, Glyph]) => (
            <IconButton
              key={label}
              label={label}
              icon={<Glyph weight={size === "small" ? "regular" : "light"} />}
              onClick={() => setIcon(label)}
            />
          ))}
        </Joined>
      ))}
      <Joined size="small">
        {(
          [
            "left",
            "up",
            "right",
            "down",
            "close",
            "plus",
            "minus",
            "more",
            "check",
          ] as const
        ).map((name) => (
          <IconButton
            icon={name}
            key={name}
            label={name}
            onClick={() => setIcon(name)}
          />
        ))}
      </Joined>
      <DirectionProvider dir="rtl">
        <Joined dir="rtl">
          <Cell>١</Cell>
          <Cell>٢</Cell>
        </Joined>
      </DirectionProvider>
      <Slot title="Clear selection">
        <PlainButton onClick={() => setIcon("")}>
          <Icon name="close" />
          <VisuallyHidden>Clear</VisuallyHidden>
        </PlainButton>
      </Slot>
      {icon && (
        <Portal>
          <output style={{ position: "fixed", bottom: 24, left: 24 }}>
            {icon}
          </output>
        </Portal>
      )}
    </Stack>
  );
}

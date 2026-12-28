import { useState } from "react";
import { CopyIcon } from "@phosphor-icons/react/dist/csr/Copy";
import { DownloadSimpleIcon } from "@phosphor-icons/react/dist/csr/DownloadSimple";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlass";
import { PencilSimpleIcon } from "@phosphor-icons/react/dist/csr/PencilSimple";
import { TrashIcon } from "@phosphor-icons/react/dist/csr/Trash";
import {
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
  DirectionProvider,
  Menu,
  MenuTrigger,
  MenuContent,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuLabel,
  MenuItem,
  Stack,
  Cell,
  Button,
  AccessibleIcon,
  Icon,
  VisuallyHidden,
  IconButton,
  Joined,
  PlainButton,
  Portal,
  Slot,
} from "../../src";

export default { title: "Patterns/Actions", id: "composition" };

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

Panels.storyName = "Action lists and menus";

Toolbars.storyName = "Menu bar and toolbar";

Icons.storyName = "Icon buttons";

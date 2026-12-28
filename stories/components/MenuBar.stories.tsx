import { useState } from "react";
import * as Iris from "../../src";

export default { title: "Components/Menus/Menu bar", id: "components-menubar" };

export function MenuBar() {
  return (
    <Iris.MenuBar aria-label="Application" size="small">
      <Iris.MenuBarMenu>
        <Iris.MenuBarTrigger>File</Iris.MenuBarTrigger>
        <Iris.MenuBarContent>
          <Iris.MenuBarItem>New</Iris.MenuBarItem>
          <Iris.MenuBarItem>Open</Iris.MenuBarItem>
        </Iris.MenuBarContent>
      </Iris.MenuBarMenu>
      <Iris.MenuBarMenu>
        <Iris.MenuBarTrigger>Edit</Iris.MenuBarTrigger>
        <Iris.MenuBarContent>
          <Iris.MenuBarItem>Undo</Iris.MenuBarItem>
          <Iris.MenuBarItem disabled>Redo</Iris.MenuBarItem>
        </Iris.MenuBarContent>
      </Iris.MenuBarMenu>
    </Iris.MenuBar>
  );
}

export function MenuBarMenu() {
  return (
    <Iris.MenuBar>
      {["File", "Window"].map((label) => (
        <Iris.MenuBarMenu value={label} key={label}>
          <Iris.MenuBarTrigger>{label}</Iris.MenuBarTrigger>
          <Iris.MenuBarContent>
            <Iris.MenuBarItem>Close {label}</Iris.MenuBarItem>
          </Iris.MenuBarContent>
        </Iris.MenuBarMenu>
      ))}
    </Iris.MenuBar>
  );
}

export function MenuBarTrigger() {
  return (
    <Iris.MenuBar>
      <Iris.MenuBarMenu>
        <Iris.MenuBarTrigger>File</Iris.MenuBarTrigger>
        <Iris.MenuBarContent>
          <Iris.MenuBarItem>New</Iris.MenuBarItem>
          <Iris.MenuBarItem>Open</Iris.MenuBarItem>
        </Iris.MenuBarContent>
      </Iris.MenuBarMenu>
      <Iris.MenuBarMenu>
        <Iris.MenuBarTrigger disabled>Share</Iris.MenuBarTrigger>
        <Iris.MenuBarContent>
          <Iris.MenuBarItem>Invite</Iris.MenuBarItem>
        </Iris.MenuBarContent>
      </Iris.MenuBarMenu>
    </Iris.MenuBar>
  );
}

export function MenuBarContent() {
  return (
    <Iris.MenuBar>
      <Iris.MenuBarMenu>
        <Iris.MenuBarTrigger>View</Iris.MenuBarTrigger>
        <Iris.MenuBarContent align="start" sideOffset={8}>
          <Iris.MenuBarItem>Grid</Iris.MenuBarItem>
          <Iris.MenuBarItem>List</Iris.MenuBarItem>
        </Iris.MenuBarContent>
      </Iris.MenuBarMenu>
    </Iris.MenuBar>
  );
}

export function MenuBarItem() {
  const [scale, setScale] = useState(100);
  return (
    <Iris.MenuBar>
      <Iris.MenuBarMenu>
        <Iris.MenuBarTrigger>Zoom · {scale}%</Iris.MenuBarTrigger>
        <Iris.MenuBarContent>
          <Iris.MenuBarItem onSelect={() => setScale(scale + 10)}>
            Zoom in
          </Iris.MenuBarItem>
          <Iris.MenuBarItem onSelect={() => setScale(100)}>
            Actual size
          </Iris.MenuBarItem>
        </Iris.MenuBarContent>
      </Iris.MenuBarMenu>
    </Iris.MenuBar>
  );
}

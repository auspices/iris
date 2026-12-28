import { useState } from "react";
import * as Iris from "../../src";

export default { title: "Components/Content" };

export function Code() {
  return (
    <span>
      Saved as <Iris.Code>study-01.svg</Iris.Code>
    </span>
  );
}

export function Tag() {
  return (
    <Iris.Joined direction="vertical">
      <Iris.Cell>
        <Iris.Tag tone="neutral">Draft</Iris.Tag>
        Canal.jpg
      </Iris.Cell>
      <Iris.Cell style={{ flexWrap: "wrap" }}>
        <Iris.Tag>Drawing</Iris.Tag>
        <Iris.Tag label="Print">
          <a href="#prints">Print</a>
        </Iris.Tag>
      </Iris.Cell>
    </Iris.Joined>
  );
}

export function Prose() {
  return (
    <Iris.Prose>
      <h2>First edition</h2>
      <p>Twenty-five numbered prints on cotton paper.</p>
      <blockquote>Signed on the reverse.</blockquote>
    </Iris.Prose>
  );
}

export function Truncate() {
  return (
    <Iris.Cell style={{ maxWidth: "12rem" }}>
      <Iris.Truncate title="Untitled (Study for an edition in blue)">
        Untitled (Study for an edition in blue)
      </Iris.Truncate>
    </Iris.Cell>
  );
}

export function ThemeSwitch() {
  const [theme, setTheme] = useState<Iris.Theme>("system");
  return (
    <Iris.Surface theme={theme === "system" ? undefined : theme}>
      <Iris.Joined direction="vertical">
        <Iris.ThemeSwitch value={theme} onValueChange={setTheme} />
        <Iris.Cell>Preview · {theme}</Iris.Cell>
      </Iris.Joined>
    </Iris.Surface>
  );
}

import { useState } from "react";
import * as Iris from "../../src";

export default {
  title: "Components/Navigation/Links and pagination",
  id: "components-navigation",
};

export function NavigationMenu() {
  return (
    <Iris.NavigationMenu aria-label="Archive" delayDuration={100}>
      <Iris.NavigationList>
        <Iris.NavigationItem value="work">
          <Iris.NavigationTrigger>Index</Iris.NavigationTrigger>
          <Iris.NavigationContent>
            <Iris.NavigationLink href="#drawings">Drawings</Iris.NavigationLink>
            <Iris.NavigationLink href="#films">Films</Iris.NavigationLink>
          </Iris.NavigationContent>
        </Iris.NavigationItem>
        <Iris.NavigationItem>
          <Iris.NavigationLink href="#works">Works</Iris.NavigationLink>
        </Iris.NavigationItem>
        <Iris.NavigationItem>
          <Iris.NavigationLink href="#info">Info</Iris.NavigationLink>
        </Iris.NavigationItem>
      </Iris.NavigationList>
    </Iris.NavigationMenu>
  );
}

export function NavigationList() {
  return (
    <Iris.NavigationMenu aria-label="Archive">
      <Iris.NavigationList>
        <Iris.NavigationItem>
          <Iris.NavigationLink href="#works">Works</Iris.NavigationLink>
        </Iris.NavigationItem>
        <Iris.NavigationItem>
          <Iris.NavigationLink href="#info">Info</Iris.NavigationLink>
        </Iris.NavigationItem>
      </Iris.NavigationList>
    </Iris.NavigationMenu>
  );
}

export function NavigationItem() {
  return (
    <Iris.NavigationMenu aria-label="Archive">
      <Iris.NavigationList>
        {["Print", "Film", "Web"].map((name) => (
          <Iris.NavigationItem key={name} value={name}>
            <Iris.NavigationLink href={"#" + name}>{name}</Iris.NavigationLink>
          </Iris.NavigationItem>
        ))}
      </Iris.NavigationList>
    </Iris.NavigationMenu>
  );
}

export function NavigationTrigger() {
  return (
    <Iris.NavigationMenu aria-label="Archive">
      <Iris.NavigationList>
        <Iris.NavigationItem value="work">
          <Iris.NavigationTrigger>
            Media <Iris.Icon name="down" />
          </Iris.NavigationTrigger>
          <Iris.NavigationContent>
            <Iris.NavigationLink href="#drawings">Drawings</Iris.NavigationLink>
            <Iris.NavigationLink href="#films">Films</Iris.NavigationLink>
          </Iris.NavigationContent>
        </Iris.NavigationItem>
      </Iris.NavigationList>
    </Iris.NavigationMenu>
  );
}

export function NavigationContent() {
  return (
    <Iris.NavigationMenu aria-label="Archive" defaultValue="work">
      <Iris.NavigationList>
        <Iris.NavigationItem value="work">
          <Iris.NavigationTrigger>Works</Iris.NavigationTrigger>
          <Iris.NavigationContent size="medium">
            <Iris.NavigationLink href="#drawings">Drawings</Iris.NavigationLink>
            <Iris.NavigationLink href="#films">Films</Iris.NavigationLink>
          </Iris.NavigationContent>
        </Iris.NavigationItem>
      </Iris.NavigationList>
    </Iris.NavigationMenu>
  );
}

export function NavigationLink() {
  const [current, setCurrent] = useState("All");
  return (
    <Iris.NavigationMenu aria-label="Archive">
      <Iris.NavigationList>
        {["All", "Recent"].map((name) => (
          <Iris.NavigationItem key={name}>
            <Iris.NavigationLink
              href={"#" + name}
              active={current === name}
              onSelect={() => setCurrent(name)}
            >
              {name}
            </Iris.NavigationLink>
          </Iris.NavigationItem>
        ))}
      </Iris.NavigationList>
    </Iris.NavigationMenu>
  );
}

export function Pagination() {
  const [page, setPage] = useState(1);
  return <Iris.Pagination page={page} pageCount={12} onPageChange={setPage} />;
}

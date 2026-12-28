import { useState } from "react";
import {
  Button,
  Cell,
  Disclosure,
  DisclosureTrigger,
  DisclosureContent,
  Pagination,
} from "../../src";
import { Sections, Questions } from "../shared";
export default { title: "Patterns/Navigation", id: "navigation" };
export const Tabs = Sections;
export const Accordion = Questions;
export function Expand() {
  return (
    <Disclosure>
      <DisclosureTrigger asChild>
        <Button>Details</Button>
      </DisclosureTrigger>
      <DisclosureContent>
        <Cell>Ink on paper</Cell>
      </DisclosureContent>
    </Disclosure>
  );
}
export function Pages() {
  const [page, setPage] = useState(3);
  return (
    <Pagination
      page={page}
      pageCount={12}
      onPageChange={setPage}
      size="small"
    />
  );
}

Pages.storyName = "Pagination";

Expand.storyName = "Disclosure";

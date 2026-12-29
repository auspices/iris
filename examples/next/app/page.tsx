import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import {
  Button,
  ButtonLink,
  Cell,
  DefinitionList,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
  IconButton,
  Joined,
  Select,
  Stack,
  Table,
  TextField,
} from "@auspices/iris";

import { Bookmark } from "./bookmark";

const editions = [
  { title: "Untitled (Study)", year: 2025, edition: "1 of 25" },
  { title: "Untitled (Proof)", year: 2024, edition: "1 of 10" },
];

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q : "";
  const results = editions.filter(({ title, year }) =>
    (title + " " + year).toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <main style={{ maxWidth: "42rem" }}>
      <Stack gap="large">
        <nav aria-label="Archive">
          <Joined direction="vertical">
            <Joined direction="responsive" columns={3}>
              <ButtonLink href="#works">Works</ButtonLink>
              <ButtonLink href="#editions">Editions</ButtonLink>
              <ButtonLink href="#information">Information</ButtonLink>
            </Joined>
            <form action="/#editions">
              <Joined>
                <TextField
                  type="search"
                  label="Search"
                  name="q"
                  defaultValue={query}
                  placeholder="Title or year"
                />
                <IconButton
                  type="submit"
                  label="Find"
                  icon={<MagnifyingGlassIcon weight="regular" />}
                />
              </Joined>
            </form>
          </Joined>
        </nav>
        <DefinitionList id="information">
          <dt>Title</dt>
          <dd>Untitled (Study)</dd>
          <dt>Medium</dt>
          <dd>Ink on paper</dd>
          <dt>Dimensions</dt>
          <dd>
            <DefinitionList
              definitions={[
                { term: "mm", definition: "210 × 297" },
                { term: "cm", definition: "21 × 29.7" },
              ]}
            />
          </dd>
        </DefinitionList>
        <Joined id="works">
          <Cell>Format</Cell>
          <Select
            aria-label="Format"
            defaultValue="svg"
            options={[
              { label: "SVG", value: "svg" },
              { label: "PNG", value: "png" },
            ]}
          />
          <Dialog>
            <DialogTrigger asChild>
              <Button>Details</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogTitle>Edition details</DialogTitle>
              <DialogDescription>
                Signed and numbered on the reverse.
              </DialogDescription>
              <DialogClose asChild>
                <Button>Close</Button>
              </DialogClose>
            </DialogContent>
          </Dialog>
          <Bookmark />
        </Joined>
        <Table id="editions" aria-label="Editions">
          <thead>
            <tr>
              <th scope="col">Title</th>
              <th scope="col">Year</th>
              <th scope="col">Edition</th>
            </tr>
          </thead>
          <tbody>
            {results.map((row) => (
              <tr key={row.title}>
                <td>{row.title}</td>
                <td>{row.year}</td>
                <td>{row.edition}</td>
              </tr>
            ))}
            {!results.length && (
              <tr>
                <td colSpan={3}>No results</td>
              </tr>
            )}
          </tbody>
        </Table>
      </Stack>
    </main>
  );
}

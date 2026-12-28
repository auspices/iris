import { useState } from "react";
import {
  Button,
  Cell,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Icon,
  Joined,
  TableButton,
  Select,
  Table,
  TextField,
} from "../src";
import { Figure } from "./Figure";

export default { title: "Examples" };

const editions = [
  {
    title: "Aperture",
    year: 2026,
    medium: "Etching",
    paper: "210 × 297",
    printed: 25,
    placed: 12,
    count: 18,
    offset: 10,
  },
  {
    title: "Cut Corner",
    year: 2026,
    medium: "Screenprint",
    paper: "420 × 594",
    printed: 12,
    placed: 12,
    count: 6,
    offset: 44,
  },
  {
    title: "Heliotrope",
    year: 2025,
    medium: "Lithograph",
    paper: "300 × 300",
    printed: 40,
    placed: 32,
    count: 32,
    offset: 0,
  },
  {
    title: "Night Index",
    year: 2025,
    medium: "Screenprint",
    paper: "500 × 700",
    printed: 20,
    placed: 18,
    count: 12,
    offset: 22,
  },
  {
    title: "Perihelion",
    year: 2024,
    medium: "Etching",
    paper: "210 × 297",
    printed: 10,
    placed: 4,
    count: 7,
    offset: 46,
  },
  {
    title: "Small Hours",
    year: 2024,
    medium: "Lithograph",
    paper: "180 × 240",
    printed: 30,
    placed: 30,
    count: 5,
    offset: 8,
  },
  {
    title: "Transit",
    year: 2023,
    medium: "Screenprint",
    paper: "420 × 594",
    printed: 50,
    placed: 21,
    count: 24,
    offset: 44,
  },
  {
    title: "Two Orbits",
    year: 2022,
    medium: "Etching",
    paper: "297 × 420",
    printed: 15,
    placed: 12,
    count: 2,
    offset: 0,
  },
].map((work) => ({ ...work, available: work.printed - work.placed }));

type Edition = (typeof editions)[number];
type SortKey = "title" | "medium" | "year" | "printed" | "placed" | "available";

function Work({ work }: { work: Edition }) {
  const { title, year, medium, paper, count, offset } = work;
  function drawing(size: number) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="-232 -232 464 464"
        aria-hidden="true"
      >
        <Figure
          shape={medium === "Screenprint" ? "rect" : "ellipse"}
          count={count}
          offset={offset}
          width={size < 100 ? 7 : 1.5}
        />
      </svg>
    );
  }
  return (
    <Dialog>
      <DialogTrigger asChild>
        <TableButton className="edition-work">
          {drawing(36)}
          <span>{title}</span>
        </TableButton>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>
          {title}, {year}
        </DialogTitle>
        <Cell style={{ justifyContent: "center" }}>{drawing(260)}</Cell>
        <DialogDescription>
          {medium} · {paper} mm · Edition of {work.printed}
        </DialogDescription>
        <DialogClose asChild>
          <Button>Close</Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}

export function ComplexTable() {
  const [query, setQuery] = useState("");
  const [stock, setStock] = useState("all");
  const [sort, setSort] = useState<SortKey>("year");
  const [ascending, setAscending] = useState(false);
  const works = editions
    .filter((work) => {
      const text = [work.title, work.medium, work.year].join(" ").toLowerCase();
      return (
        text.includes(query.trim().toLowerCase()) &&
        (stock === "all" ||
          (stock === "available" ? work.available > 0 : work.available === 0))
      );
    })
    .sort((a, b) => {
      const order =
        sort === "title" || sort === "medium"
          ? a[sort].localeCompare(b[sort])
          : a[sort] - b[sort];
      return ascending ? order : -order;
    });
  function header(key: SortKey, label: string, rowSpan = 1) {
    const active = sort === key;
    return (
      <th
        scope="col"
        rowSpan={rowSpan}
        aria-sort={
          active ? (ascending ? "ascending" : "descending") : undefined
        }
      >
        <TableButton
          onClick={() => {
            setSort(key);
            setAscending(active ? !ascending : true);
          }}
        >
          {label}
          {active && <Icon name={ascending ? "up" : "down"} />}
        </TableButton>
      </th>
    );
  }
  const total = (key: "printed" | "placed" | "available") =>
    works.reduce((sum, row) => sum + row[key], 0);
  return (
    <Joined direction="vertical" size="small">
      <Joined direction="responsive">
        <TextField
          type="search"
          label="Search"
          placeholder="Title, medium or year"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Joined>
          <Select
            aria-label="Availability"
            className="grow"
            value={stock}
            onValueChange={setStock}
            options={[
              { value: "all", label: "All editions" },
              { value: "available", label: "Available" },
              { value: "sold", label: "Sold out" },
            ]}
          />
          <Button
            onClick={() => {
              setQuery("");
              setStock("all");
              setSort("year");
              setAscending(false);
            }}
          >
            Reset
          </Button>
        </Joined>
      </Joined>
      <div className="edition-scroll">
        <Table aria-label="Edition inventory" className="edition-table">
          <colgroup span={4} />
          <colgroup span={3} />
          <thead>
            <tr>
              {header("title", "Work", 2)}
              {header("year", "Year", 2)}
              {header("medium", "Medium", 2)}
              <th rowSpan={2} scope="col">
                Sheet (mm)
              </th>
              <th colSpan={3} scope="colgroup">
                Edition
              </th>
            </tr>
            <tr>
              {header("printed", "Printed")}
              {header("placed", "Placed")}
              {header("available", "Available")}
            </tr>
          </thead>
          <tbody>
            {works.map((work) => (
              <tr key={work.title}>
                <th scope="row">
                  <Work work={work} />
                </th>
                <td>{work.year}</td>
                <td>
                  <TableButton
                    title={"Filter by " + work.medium}
                    onClick={() =>
                      setQuery(query === work.medium ? "" : work.medium)
                    }
                  >
                    {work.medium}
                  </TableButton>
                </td>
                <td>{work.paper}</td>
                <td>{work.printed}</td>
                <td>{work.placed}</td>
                <td>{work.available}</td>
              </tr>
            ))}
            {!works.length && (
              <tr>
                <td colSpan={7}>No matching editions</td>
              </tr>
            )}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colSpan={4} aria-live="polite">
                {works.length} {works.length === 1 ? "work" : "works"}
              </th>
              <td>{total("printed")}</td>
              <td>{total("placed")}</td>
              <td>{total("available")}</td>
            </tr>
          </tfoot>
        </Table>
      </div>
    </Joined>
  );
}

import { useState } from "react";
import * as Iris from "../../src";

export default { title: "Components/Data display", id: "components-layout" };

export function DefinitionList() {
  return (
    <Iris.Stack>
      <Iris.DefinitionList>
        <dt>Title</dt>
        <dd>Study</dd>
        <dt>Medium</dt>
        <dd>Ink on paper</dd>
        <dt>Year</dt>
        <dd>2026</dd>
        <dt>Dimensions</dt>
        <dd>
          <Iris.DefinitionList>
            <dt>cm</dt>
            <dd>21 × 29.7</dd>
            <dt>in</dt>
            <dd>8.27 × 11.69</dd>
          </Iris.DefinitionList>
        </dd>
      </Iris.DefinitionList>
      <Iris.DefinitionList
        size="small"
        definitions={[
          { term: "Title", definition: "Study", href: "#study" },
          {
            term: "Edition",
            definitions: [
              { term: "Prints", definition: 12 },
              { term: "Proofs", definition: 0 },
            ],
          },
        ]}
      />
    </Iris.Stack>
  );
}

export function Table() {
  return (
    <Iris.Table aria-label="Editions" size="small">
      <thead>
        <tr>
          <th scope="col">Work</th>
          <th scope="col">Year</th>
          <th scope="col">Edition</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Transit</th>
          <td>2023</td>
          <td>12 of 50</td>
        </tr>
        <tr>
          <th scope="row">Aperture</th>
          <td>2026</td>
          <td>2 of 25</td>
        </tr>
      </tbody>
    </Iris.Table>
  );
}

export function TableButton() {
  const [ascending, setAscending] = useState(true);
  const [selected, setSelected] = useState<number>();
  const years = ascending ? [2025, 2026] : [2026, 2025];
  return (
    <Iris.Table aria-label="Editions">
      <thead>
        <tr>
          <th scope="col" aria-sort={ascending ? "ascending" : "descending"}>
            <Iris.TableButton onClick={() => setAscending(!ascending)}>
              Year <Iris.Icon name={ascending ? "up" : "down"} />
            </Iris.TableButton>
          </th>
          <th scope="col">Proof</th>
        </tr>
      </thead>
      <tbody>
        {years.map((year) => (
          <tr key={year}>
            <th scope="row">{year}</th>
            <td>
              <Iris.TableButton
                aria-pressed={selected === year}
                onClick={() =>
                  setSelected(selected === year ? undefined : year)
                }
              >
                {selected === year ? "Selected" : "Select"}
              </Iris.TableButton>
            </td>
          </tr>
        ))}
      </tbody>
    </Iris.Table>
  );
}

export function TableLink() {
  return (
    <Iris.Table aria-label="Print index">
      <thead>
        <tr>
          <th scope="col">
            <Iris.TableLink href="#editions">Editions</Iris.TableLink>
          </th>
          <th scope="col">Year</th>
        </tr>
      </thead>
      <tbody id="editions">
        <tr id="transit">
          <td>
            <Iris.TableLink href="#transit">Transit</Iris.TableLink>
          </td>
          <td>2023</td>
        </tr>
      </tbody>
    </Iris.Table>
  );
}

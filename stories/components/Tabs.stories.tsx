import { useState } from "react";
import * as Iris from "../../src";

export default { title: "Components/Navigation/Tabs", id: "components-tabs" };

export function Tabs() {
  const [tab, setTab] = useState("details");
  return (
    <Iris.Tabs value={tab} onValueChange={setTab}>
      <Iris.TabList aria-label="Work">
        <Iris.Tab value="details">Details</Iris.Tab>
        <Iris.Tab value="price">Price</Iris.Tab>
      </Iris.TabList>
      <Iris.TabPanel value="details">Ink on paper</Iris.TabPanel>
      <Iris.TabPanel value="price">$120</Iris.TabPanel>
    </Iris.Tabs>
  );
}

export function TabList() {
  return (
    <Iris.Tabs defaultValue="details" activationMode="manual">
      <Iris.TabList aria-label="Work" loop={false}>
        <Iris.Tab value="details">Details</Iris.Tab>
        <Iris.Tab value="price">Price</Iris.Tab>
      </Iris.TabList>
      <Iris.TabPanel value="details">Ink on paper</Iris.TabPanel>
      <Iris.TabPanel value="price">$120</Iris.TabPanel>
    </Iris.Tabs>
  );
}

export function Tab() {
  return (
    <Iris.Tabs defaultValue="details">
      <Iris.TabList aria-label="Work">
        <Iris.Tab value="details">Details</Iris.Tab>
        <Iris.Tab value="price" disabled>
          Price
        </Iris.Tab>
      </Iris.TabList>
      <Iris.TabPanel value="details">Ink on paper</Iris.TabPanel>
      <Iris.TabPanel value="price">$120</Iris.TabPanel>
    </Iris.Tabs>
  );
}

export function TabPanel() {
  return (
    <Iris.Tabs defaultValue="details">
      <Iris.TabList aria-label="Work">
        <Iris.Tab value="details">Details</Iris.Tab>
        <Iris.Tab value="price">Price</Iris.Tab>
      </Iris.TabList>
      <Iris.TabPanel value="details">
        <Iris.TextField label="Title" defaultValue="Transit" />
      </Iris.TabPanel>
      <Iris.TabPanel value="price">$120</Iris.TabPanel>
    </Iris.Tabs>
  );
}

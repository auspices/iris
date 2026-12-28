import { useState } from "react";
import * as Iris from "../../src";

export default {
  title: "Components/Navigation/Accordion and disclosure",
  id: "components-sections",
};

export function Accordion() {
  return (
    <Iris.Accordion type="single" collapsible defaultValue="Paper">
      <Iris.AccordionItem value="Paper">
        <Iris.AccordionTrigger>Paper</Iris.AccordionTrigger>
        <Iris.AccordionContent>Cotton rag, 300 gsm</Iris.AccordionContent>
      </Iris.AccordionItem>
      <Iris.AccordionItem value="Size">
        <Iris.AccordionTrigger>Size</Iris.AccordionTrigger>
        <Iris.AccordionContent>210 × 297 mm</Iris.AccordionContent>
      </Iris.AccordionItem>
    </Iris.Accordion>
  );
}

export function AccordionItem() {
  return (
    <Iris.Accordion type="multiple" defaultValue={["Size"]}>
      <Iris.AccordionItem value="Size">
        <Iris.AccordionTrigger>Size</Iris.AccordionTrigger>
        <Iris.AccordionContent>210 × 297 mm</Iris.AccordionContent>
      </Iris.AccordionItem>
      <Iris.AccordionItem value="Frame" disabled>
        <Iris.AccordionTrigger>Frame</Iris.AccordionTrigger>
        <Iris.AccordionContent>Unframed</Iris.AccordionContent>
      </Iris.AccordionItem>
    </Iris.Accordion>
  );
}

export function AccordionTrigger() {
  return (
    <Iris.Accordion type="single" collapsible>
      <Iris.AccordionItem value="Details">
        <Iris.AccordionTrigger>Details</Iris.AccordionTrigger>
        <Iris.AccordionContent>Signed in pencil</Iris.AccordionContent>
      </Iris.AccordionItem>
    </Iris.Accordion>
  );
}

export function AccordionContent() {
  return (
    <Iris.Accordion type="single" collapsible defaultValue="Format">
      <Iris.AccordionItem value="Format">
        <Iris.AccordionTrigger>Format</Iris.AccordionTrigger>
        <Iris.AccordionContent>
          <Iris.RadioGroup defaultValue="svg" aria-label="Format">
            <label>
              <Iris.RadioButton value="svg" /> SVG
            </label>
            <label>
              <Iris.RadioButton value="pdf" /> PDF
            </label>
          </Iris.RadioGroup>
        </Iris.AccordionContent>
      </Iris.AccordionItem>
    </Iris.Accordion>
  );
}

export function Disclosure() {
  const [open, setOpen] = useState(false);
  return (
    <Iris.Disclosure open={open} onOpenChange={setOpen}>
      <Iris.Joined direction="vertical">
        <Iris.DisclosureTrigger asChild>
          <Iris.Button>{open ? "Hide notes" : "Show notes"}</Iris.Button>
        </Iris.DisclosureTrigger>
        <Iris.DisclosureContent>
          <Iris.Cell>Signed on the reverse</Iris.Cell>
        </Iris.DisclosureContent>
      </Iris.Joined>
    </Iris.Disclosure>
  );
}

export function DisclosureTrigger() {
  return (
    <Iris.Disclosure>
      <Iris.Joined direction="vertical">
        <Iris.DisclosureTrigger asChild>
          <Iris.Button>
            Dimensions <Iris.Icon name="down" />
          </Iris.Button>
        </Iris.DisclosureTrigger>
        <Iris.DisclosureContent>
          <Iris.Cell>210 × 297 mm</Iris.Cell>
        </Iris.DisclosureContent>
      </Iris.Joined>
    </Iris.Disclosure>
  );
}

export function DisclosureContent() {
  return (
    <Iris.Disclosure defaultOpen>
      <Iris.Joined direction="vertical">
        <Iris.DisclosureTrigger asChild>
          <Iris.Button>Edition info</Iris.Button>
        </Iris.DisclosureTrigger>
        <Iris.DisclosureContent>
          <Iris.DefinitionList>
            <dt>Year</dt>
            <dd>2026</dd>
            <dt>Size</dt>
            <dd>25</dd>
          </Iris.DefinitionList>
        </Iris.DisclosureContent>
      </Iris.Joined>
    </Iris.Disclosure>
  );
}

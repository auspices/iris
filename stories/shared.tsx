import { useState } from "react";
import {
  Button,
  IconButton,
  Stack,
  Menu,
  MenuTrigger,
  MenuContent,
  MenuItem,
  Submenu,
  SubmenuContent,
  SubmenuTrigger,
  MenuCheckboxItem,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
  TextField,
  Popover,
  PopoverTrigger,
  PopoverContent,
  Tooltip,
  Joined,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Tabs,
  TabList,
  Tab,
  TabPanel,
} from "../src";

export const formats = [
  { value: "svg", label: "SVG" },
  { value: "png", label: "PNG" },
  { value: "pdf", label: "PDF" },
  { value: "tiff", label: "TIFF", disabled: true },
];

export function Actions() {
  const [open, setOpen] = useState(false);
  const [marks, setMarks] = useState(false);
  const [result, setResult] = useState("");
  return (
    <Stack gap="small">
      <Joined className="tools" equal>
        <Menu>
          <MenuTrigger asChild>
            <Button>Menu</Button>
          </MenuTrigger>
          <MenuContent>
            <MenuItem onSelect={() => setResult("Duplicated")}>
              Duplicate
            </MenuItem>
            <MenuCheckboxItem checked={marks} onCheckedChange={setMarks}>
              Crop marks
            </MenuCheckboxItem>
            <Submenu>
              <SubmenuTrigger>Rotate</SubmenuTrigger>
              <SubmenuContent>
                {[90, 180, 270].map((angle) => (
                  <MenuItem
                    key={angle}
                    onSelect={() => setResult("Rotated " + angle + "°")}
                  >
                    {angle}°
                  </MenuItem>
                ))}
              </SubmenuContent>
            </Submenu>
          </MenuContent>
        </Menu>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>Dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogTitle>Rename drawing</DialogTitle>
            <DialogDescription>
              Choose a name for this edition.
            </DialogDescription>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setOpen(false);
                setResult(
                  "Renamed to " + new FormData(e.currentTarget).get("title"),
                );
              }}
            >
              <Joined direction="vertical">
                <TextField name="title" label="Title" defaultValue="Untitled" />
                <Joined equal>
                  <DialogClose asChild>
                    <Button>Cancel</Button>
                  </DialogClose>
                  <Button type="submit">Rename</Button>
                </Joined>
              </Joined>
            </form>
          </DialogContent>
        </Dialog>
        <Popover>
          <PopoverTrigger asChild>
            <Button>Popover</Button>
          </PopoverTrigger>
          <PopoverContent aria-label="Print details">
            Edition of 25
            <br />
            210 × 297 mm
          </PopoverContent>
        </Popover>
        <Tooltip content="Add a drawing">
          <IconButton
            icon="plus"
            label="New drawing"
            onClick={() => setResult("New drawing")}
          />
        </Tooltip>
      </Joined>
      {result && <output>{result}</output>}
    </Stack>
  );
}

export function Sections() {
  return (
    <Tabs defaultValue="drawing">
      <TabList aria-label="Details">
        <Tab value="drawing">Drawing</Tab>
        <Tab value="print">Print</Tab>
        <Tab value="file">File</Tab>
      </TabList>
      <TabPanel value="drawing">Ink on paper, 210 × 297 mm</TabPanel>
      <TabPanel value="print">Edition of 25, signed and numbered</TabPanel>
      <TabPanel value="file">Vector paths, SVG</TabPanel>
    </Tabs>
  );
}

export function Questions() {
  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="paper">
        <AccordionTrigger>Paper</AccordionTrigger>
        <AccordionContent>Uncoated cotton, 250 g/m²</AccordionContent>
      </AccordionItem>
      <AccordionItem value="ink">
        <AccordionTrigger>Ink</AccordionTrigger>
        <AccordionContent>Black pigment, archival</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

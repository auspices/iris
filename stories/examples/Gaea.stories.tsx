import { useEffect, useId, useRef, useState } from "react";
import * as Iris from "../../src";
import { ListIcon } from "@phosphor-icons/react/dist/csr/List";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { DownloadSimpleIcon } from "@phosphor-icons/react/dist/csr/DownloadSimple";
import { UploadSimpleIcon } from "@phosphor-icons/react/dist/csr/UploadSimple";

export default {
  title: "Examples/Gaea",
  decorators: [
    (Story: () => React.ReactNode) => (
      <Iris.Toaster>
        <Story />
      </Iris.Toaster>
    ),
  ],
};

export function Collections() {
  const { toast } = Iris.useToast();
  const [collections, setCollections] = useState([
    { title: "Printed matter", count: 32, updated: "2m ago" },
    { title: "Sky studies", count: 12, updated: "1h ago" },
    { title: "Index of repeating patterns", count: 284, updated: "4h ago" },
    { title: "Unsorted", count: 0, updated: "1d ago" },
    { title: "Screenshots", count: 142, updated: "3d ago" },
    { title: "Correspondence", count: 5, updated: "2w ago" },
    { title: "Field recordings", count: 63, updated: "3w ago" },
    { title: "Notes", count: 19, updated: "2mo ago" },
    { title: "Publications", count: 11, updated: "2mo ago" },
  ]);
  const [query, setQuery] = useState("");
  const [creating, setCreating] = useState(false);
  const [page, setPage] = useState(1);
  const [opened, setOpened] = useState<{ title: string; count?: number }>();
  const per = 4;
  const title = query.trim();
  const results = collections.filter((c) =>
    c.title.toLowerCase().includes(title.toLowerCase()),
  );
  const canCreate =
    !!title &&
    !results.some((c) => c.title.toLowerCase() === title.toLowerCase());
  useEffect(() => {
    function readPage() {
      const n = Number(new URLSearchParams(location.hash.slice(1)).get("page"));
      setPage(
        Number.isInteger(n) && n > 0 && n <= Math.ceil(collections.length / per)
          ? n
          : 1,
      );
    }
    readPage();
    window.addEventListener("hashchange", readPage);
    return () => window.removeEventListener("hashchange", readPage);
  }, [collections.length]);
  const start = title ? 0 : (page - 1) * per;
  return (
    <Iris.Stack>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (canCreate) setCreating(true);
          else if (results[0]) setOpened(results[0]);
        }}
      >
        <Iris.Joined direction="vertical">
          <Iris.Joined>
            <Iris.Menu>
              <Iris.MenuTrigger asChild>
                <Iris.Button>
                  studio <Iris.Icon name="down" />
                </Iris.Button>
              </Iris.MenuTrigger>
              <Iris.MenuContent>
                <Iris.MenuItem onSelect={() => setOpened({ title: "Account" })}>
                  account
                </Iris.MenuItem>
                <Iris.MenuItem onSelect={() => setOpened({ title: "Capture" })}>
                  capture
                </Iris.MenuItem>
              </Iris.MenuContent>
            </Iris.Menu>
            <Iris.ClearableInput
              aria-label="Find or create collection"
              placeholder="find or create collection"
              value={query}
              onValueChange={setQuery}
            />
            {canCreate && (
              <Iris.ConfirmDialog
                open={creating}
                onOpenChange={setCreating}
                trigger={<Iris.Button>add</Iris.Button>}
                title={"Create “" + title + "”?"}
                description="Create an empty collection."
                confirmLabel="Create"
                onConfirm={() => {
                  setCollections([
                    { title, count: 0, updated: "now" },
                    ...collections,
                  ]);
                  location.hash = "page=1&per=" + per;
                  setPage(1);
                  setQuery("");
                  toast("Created " + title);
                }}
              />
            )}
          </Iris.Joined>
          {results.slice(start, title ? undefined : start + per).map((c) => (
            <Iris.Button
              key={c.title}
              className="gaea-row"
              onClick={() => setOpened(c)}
            >
              <Iris.Truncate>{c.title}</Iris.Truncate>
              <span>{c.count || "∅"}</span>
              <small>{c.updated}</small>
            </Iris.Button>
          ))}
          {!results.length && <Iris.Cell>No matching collections</Iris.Cell>}
        </Iris.Joined>
      </form>
      {!title && (
        <Iris.Pagination
          page={page}
          pageCount={Math.ceil(collections.length / per)}
          getPageHref={(n) => "#page=" + n + "&per=" + per}
        />
      )}
      <Iris.Dialog
        open={!!opened}
        onOpenChange={(open) => {
          if (!open) setOpened(undefined);
        }}
      >
        <Iris.DialogContent>
          <Iris.DialogTitle>{opened?.title}</Iris.DialogTitle>
          <Iris.DialogDescription>
            {opened?.count === undefined ? "Studio" : opened.count + " items"}
          </Iris.DialogDescription>
          {opened?.count === undefined && opened?.title === "Account" && (
            <Account />
          )}
          {opened?.count === undefined && opened?.title === "Capture" && (
            <Capture />
          )}
          <Iris.DialogClose asChild>
            <Iris.Button>Close</Iris.Button>
          </Iris.DialogClose>
        </Iris.DialogContent>
      </Iris.Dialog>
    </Iris.Stack>
  );
}

export function Account() {
  const [theme, setTheme] = useState<Iris.Theme>("system");
  return (
    <Iris.Surface theme={theme === "system" ? undefined : theme}>
      <Iris.Joined direction="vertical">
        <Iris.TextField label="username" value="studio" readOnly />
        <Iris.TextField label="email" value="studio@example.org" readOnly />
        <Iris.TextField label="created" value="17 May 2026" readOnly />
        <Iris.Joined direction="responsive">
          <Iris.Cell className="grow">color scheme</Iris.Cell>
          <Iris.ThemeSwitch
            size="medium"
            value={theme}
            onValueChange={setTheme}
          />
        </Iris.Joined>
      </Iris.Joined>
    </Iris.Surface>
  );
}

const photos: Record<string, number> = {
  "Transit.jpg": 155,
  "Heliotrope.jpg": 106,
  "Diagram.jpg": 36,
  "Study.jpg": 42,
};

export function CollectionGrid() {
  const { toast } = Iris.useToast();
  const [items, setItems] = useState([
    "Transit.jpg",
    "Night index",
    "Notes.txt",
    "Heliotrope.jpg",
    "Prints",
    "Sheet.pdf",
    "Diagram.jpg",
    "Study.jpg",
  ]);
  const [selection, setSelection] = useState<string[]>([]);
  const [opened, setOpened] = useState("");
  const [published, setPublished] = useState(false);
  const [list, setList] = useState(false);
  function move(id: string, target: number) {
    const next = items.filter((name) => name !== id);
    next.splice(target, 0, id);
    setItems(next);
  }
  function preview(id: string) {
    if (photos[id])
      return (
        <img
          src={`https://picsum.photos/id/${photos[id]}/600/600`}
          alt=""
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      );
    if (id === "Prints")
      return (
        <Iris.Grid
          minWidth="42%"
          style={{ width: "88%", maxWidth: 220, gap: 3 }}
        >
          {Object.values(photos).map((photo) => (
            <Iris.Image
              key={photo}
              src={`https://picsum.photos/id/${photo}/180/180`}
              alt=""
              width={180}
              height={180}
            />
          ))}
        </Iris.Grid>
      );
    return (
      <Iris.Box
        style={{
          width: "70%",
          maxWidth: 160,
          aspectRatio: "3/4",
          border: "1px solid",
          padding: "0.5em",
          textAlign: "left",
        }}
      >
        {id === "Notes.txt" ? (
          "The shadow of a building crosses the print at noon."
        ) : (
          <Iris.Code>
            {id.endsWith(".pdf") ? (
              "PDF"
            ) : (
              <>
                <ArrowUpRightIcon aria-hidden="true" /> {id}
              </>
            )}
          </Iris.Code>
        )}
      </Iris.Box>
    );
  }
  function actions(id: string, index: number) {
    return (
      <Iris.Menu>
        <Iris.MenuTrigger asChild>
          <Iris.IconButton
            variant="floating"
            icon="more"
            label={"Actions for " + id}
          />
        </Iris.MenuTrigger>
        <Iris.MenuContent align="end">
          <Iris.MenuItem onSelect={() => setOpened(id)}>view</Iris.MenuItem>
          <Iris.MenuSeparator />
          <Iris.MenuItem disabled={!index} onSelect={() => move(id, 0)}>
            move to top
          </Iris.MenuItem>
          <Iris.MenuItem disabled={!index} onSelect={() => move(id, index - 1)}>
            move up
          </Iris.MenuItem>
          <Iris.MenuItem
            disabled={index === items.length - 1}
            onSelect={() => move(id, index + 1)}
          >
            move down
          </Iris.MenuItem>
          <Iris.MenuItem
            disabled={index === items.length - 1}
            onSelect={() => move(id, items.length - 1)}
          >
            move to bottom
          </Iris.MenuItem>
          <Iris.MenuSeparator />
          <Iris.MenuItem
            onSelect={() => {
              setItems(items.filter((name) => name !== id));
              setSelection(selection.filter((name) => name !== id));
              toast({
                title: "Removed " + id,
                action: {
                  label: "Undo",
                  onClick: () =>
                    setItems((current) => {
                      const next = current.slice();
                      next.splice(index, 0, id);
                      return next;
                    }),
                },
              });
            }}
          >
            remove
          </Iris.MenuItem>
        </Iris.MenuContent>
      </Iris.Menu>
    );
  }
  return (
    <Iris.Stack style={{ maxWidth: "none" }}>
      <Iris.Joined>
        <Iris.Menu>
          <Iris.MenuTrigger asChild>
            <Iris.Button className="grow">
              Printed matter <Iris.Icon name="down" />
            </Iris.Button>
          </Iris.MenuTrigger>
          <Iris.MenuContent>
            <Iris.MenuLabel>last updated 2m ago</Iris.MenuLabel>
            <Iris.MenuCheckboxItem
              checked={published}
              onCheckedChange={(v) => setPublished(v === true)}
            >
              published
            </Iris.MenuCheckboxItem>
            <Iris.Submenu>
              <Iris.SubmenuTrigger>backlinks (2)</Iris.SubmenuTrigger>
              <Iris.SubmenuContent>
                {["Index", "References"].map((name) => (
                  <Iris.MenuItem key={name} onSelect={() => setOpened(name)}>
                    {name}
                  </Iris.MenuItem>
                ))}
              </Iris.SubmenuContent>
            </Iris.Submenu>
          </Iris.MenuContent>
        </Iris.Menu>
        <Iris.Toggle
          pressed={list}
          onPressedChange={setList}
          aria-label="List view"
          title="List view"
        >
          <ListIcon weight="light" aria-hidden="true" />
        </Iris.Toggle>
      </Iris.Joined>
      {list ? (
        <Iris.Joined direction="vertical">
          {items.map((id, i) => (
            <Iris.Joined key={id}>
              <Iris.Button className="grow" onClick={() => setOpened(id)}>
                {id}
              </Iris.Button>
              {actions(id, i)}
            </Iris.Joined>
          ))}
        </Iris.Joined>
      ) : (
        <Iris.FileGrid
          aria-label="Printed matter"
          value={selection}
          onValueChange={setSelection}
          onOpen={setOpened}
          files={items.map((id, i) => ({
            id,
            label: id,
            meta: photos[id] ? "600 × 600" : undefined,
            children: preview(id),
            actions: actions(id, i),
          }))}
        />
      )}
      <Iris.Joined className="gaea-bottom" size="small">
        <Iris.Cell className="grow">{selection.length} selected</Iris.Cell>
        <Iris.Button
          disabled={!selection.length}
          onClick={() => setSelection([])}
        >
          clear
        </Iris.Button>
        <Iris.Button
          disabled={!items.length}
          onClick={() =>
            setOpened(items[Math.floor(Math.random() * items.length)])
          }
        >
          random
        </Iris.Button>
      </Iris.Joined>
      <Iris.Dialog
        open={!!opened}
        onOpenChange={(open) => {
          if (!open) setOpened("");
        }}
      >
        <Iris.DialogContent>
          <Iris.DialogTitle>{opened}</Iris.DialogTitle>
          <Iris.Cell style={{ height: 260, justifyContent: "center" }}>
            {preview(opened)}
          </Iris.Cell>
          <Iris.DialogDescription>
            Printed matter · {published ? "published" : "private"}
          </Iris.DialogDescription>
          <Iris.DialogClose asChild>
            <Iris.Button>Close</Iris.Button>
          </Iris.DialogClose>
        </Iris.DialogContent>
      </Iris.Dialog>
    </Iris.Stack>
  );
}

export function Locus() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [collections, setCollections] = useState([
    "Printed matter",
    "Field recordings",
    "Notes",
    "Sky studies",
  ]);
  const [current, setCurrent] = useState("index");
  const id = useId();
  const term = query.trim();
  const matches = collections.filter((name) =>
    name.toLowerCase().includes(term.toLowerCase()),
  );
  const commands = [
    ...matches.map((name) => ({
      label: "go to " + name,
      run: () => setCurrent(name),
    })),
    ...(!term && current !== "index"
      ? [{ label: "go home", run: () => setCurrent("index") }]
      : []),
    ...(term &&
    !matches.some((name) => name.toLowerCase() === term.toLowerCase())
      ? [
          {
            label: "create “" + term + "”",
            run: () => {
              setCollections([...collections, term]);
              setCurrent(term);
            },
          },
        ]
      : []),
  ];
  useEffect(() => {
    function key(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  function change(value: string) {
    setQuery(value);
    setIndex(0);
  }
  function choose(i: number) {
    commands[i].run();
    change("");
    setOpen(false);
  }
  return (
    <Iris.Dialog
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        change("");
      }}
    >
      <Iris.Joined>
        <Iris.Cell className="grow">{current}</Iris.Cell>
        <Iris.DialogTrigger asChild>
          <Iris.Button>locus ⌘K</Iris.Button>
        </Iris.DialogTrigger>
      </Iris.Joined>
      <Iris.DialogContent>
        <Iris.DialogTitle>Locus</Iris.DialogTitle>
        <Iris.DialogDescription>
          Find or create a collection
        </Iris.DialogDescription>
        <Iris.ClearableInput
          role="combobox"
          aria-label="Commands"
          placeholder="type a command, search…"
          aria-controls={id}
          aria-expanded="true"
          aria-autocomplete="list"
          aria-activedescendant={id + "-" + index}
          value={query}
          onValueChange={change}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return;
            if (e.key === "Enter") {
              e.preventDefault();
              choose(index);
            }
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              const next =
                (index + (e.key === "ArrowDown" ? 1 : -1) + commands.length) %
                commands.length;
              setIndex(next);
              document
                .getElementById(id + "-" + next)
                ?.scrollIntoView({ block: "nearest" });
            }
          }}
        />
        <Iris.Joined
          direction="vertical"
          role="listbox"
          id={id}
          aria-label="Results"
        >
          {commands.map(({ label }, i) => (
            <Iris.Button
              className="gaea-row"
              key={label}
              id={id + "-" + i}
              tabIndex={-1}
              role="option"
              aria-selected={i === index}
              onClick={() => choose(i)}
            >
              {label}
            </Iris.Button>
          ))}
        </Iris.Joined>
      </Iris.DialogContent>
    </Iris.Dialog>
  );
}

export function Capture() {
  const [text, setText] = useState("");
  const [choosing, setChoosing] = useState(false);
  const [filter, setFilter] = useState("");
  const [ids, setIds] = useState<string[]>([]);
  const [result, setResult] = useState("");
  const names = [
    "Notes",
    "Printed matter",
    "Field recordings",
    "Sky studies",
  ].filter((name) => name.toLowerCase().includes(filter.toLowerCase()));
  if (result)
    return (
      <Iris.Joined direction="vertical">
        <Iris.Notice>{result}</Iris.Notice>
        <Iris.Button onClick={() => setResult("")}>capture another</Iris.Button>
      </Iris.Joined>
    );
  if (!choosing)
    return (
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setChoosing(true);
        }}
      >
        <Iris.Joined direction="vertical">
          <Iris.TextArea
            aria-label="Content"
            placeholder="begin typing"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={6}
          />
          <Iris.Button type="submit" disabled={!text.trim()}>
            next <Iris.Icon name="right" />
          </Iris.Button>
        </Iris.Joined>
      </form>
    );
  return (
    <Iris.Joined direction="vertical">
      <Iris.ClearableInput
        aria-label="Find collection"
        placeholder="find collection"
        value={filter}
        onValueChange={setFilter}
      />
      {names.map((name) => (
        <Iris.Toggle
          key={name}
          className="gaea-row"
          pressed={ids.includes(name)}
          onPressedChange={(pressed) =>
            setIds(pressed ? [...ids, name] : ids.filter((id) => id !== name))
          }
        >
          add to {name}
        </Iris.Toggle>
      ))}
      {!names.length && <Iris.Cell>No matching collections</Iris.Cell>}
      <Iris.Joined equal className="gaea-bottom">
        <Iris.Button onClick={() => setChoosing(false)}>
          <Iris.Icon name="left" /> back
        </Iris.Button>
        <Iris.Button
          disabled={!ids.length}
          onClick={() => {
            setResult("Added “" + text + "” to " + ids.join(", "));
            setIds([]);
            setText("");
            setFilter("");
            setChoosing(false);
          }}
        >
          add to ({ids.length}) <Iris.Icon name="right" />
        </Iris.Button>
      </Iris.Joined>
    </Iris.Joined>
  );
}

export function AddContent() {
  const { toast } = Iris.useToast();
  const picker = useRef<HTMLInputElement>(null);
  const [text, setText] = useState("");
  const [entries, setEntries] = useState<string[]>([]);
  const [queue, setQueue] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  function select(files: FileList | null) {
    if (!files?.length) return;
    setQueue(Array.from(files, (file) => file.name));
    setProgress(0);
  }
  useEffect(() => {
    if (!queue.length || progress === 100) return;
    const timer = setTimeout(() => setProgress(progress + 10), 180);
    return () => clearTimeout(timer);
  }, [queue, progress]);
  return (
    <Iris.Box
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={(e) => {
        if (!(
          e.relatedTarget instanceof Node &&
          e.currentTarget.contains(e.relatedTarget)
        ))
          setDragging(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        select(e.dataTransfer.files);
      }}
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (!text.trim()) return;
          setEntries([text, ...entries]);
          setText("");
          toast("added successfully");
        }}
      >
        <Iris.Joined direction="vertical">
          <Iris.Joined>
            <Iris.ClearableInput
              aria-label="Add content"
              placeholder="add to this collection"
              value={text}
              onValueChange={setText}
            />
            {text.trim() && <Iris.Button type="submit">add</Iris.Button>}
            <Iris.Tooltip content="drop or click to add files">
              <Iris.IconButton
                icon={<UploadSimpleIcon weight="light" />}
                label="Add files"
                onClick={() => picker.current?.click()}
              />
            </Iris.Tooltip>
          </Iris.Joined>
          <Iris.Cell
            style={{
              minHeight: 140,
              justifyContent: "center",
              background: dragging ? "var(--iris-hint)" : undefined,
            }}
          >
            {dragging ? "drop to add" : "drop files here"}
          </Iris.Cell>
          {entries.map((entry, i) => (
            <Iris.Cell key={i}>
              <Iris.Truncate>{entry}</Iris.Truncate>
            </Iris.Cell>
          ))}
        </Iris.Joined>
        <input
          type="file"
          hidden
          multiple
          ref={picker}
          onChange={(e) => {
            select(e.target.files);
            e.target.value = "";
          }}
        />
      </form>
      <Iris.Dialog
        open={queue.length > 0}
        onOpenChange={(open) => {
          if (!open) setQueue([]);
        }}
      >
        <Iris.DialogContent>
          <Iris.DialogTitle>Add files</Iris.DialogTitle>
          <Iris.DialogDescription>
            Local preview. Upload progress is simulated.
          </Iris.DialogDescription>
          {queue.map((name, i) => (
            <Iris.UploadProgress key={i} label={name} value={progress} />
          ))}
          <Iris.Joined equal>
            <Iris.DialogClose asChild>
              <Iris.Button>Cancel</Iris.Button>
            </Iris.DialogClose>
            <Iris.Button
              disabled={progress < 100}
              onClick={() => {
                setEntries([...queue, ...entries]);
                setQueue([]);
                toast("added successfully");
              }}
            >
              Add {queue.length}
            </Iris.Button>
          </Iris.Joined>
        </Iris.DialogContent>
      </Iris.Dialog>
    </Iris.Box>
  );
}

export function ContentEditor() {
  const { toast } = Iris.useToast();
  const [saved, setSaved] = useState({
    text: "The shadow of a building crosses the print at noon.",
    metadata: { location: "Studio", year: "2026" } as Record<string, string>,
    updated: "yesterday",
  });
  const [text, setText] = useState(saved.text);
  const [rows, setRows] = useState(() =>
    Object.entries(saved.metadata).map(([key, value]) => ({
      id: key,
      key,
      value,
    })),
  );
  const dirty =
    text !== saved.text ||
    rows.length !== Object.keys(saved.metadata).length ||
    rows.some(({ key, value }) => saved.metadata[key] !== value);
  const duplicate = new Set(rows.map((row) => row.key)).size !== rows.length;
  useEffect(() => {
    if (!dirty || duplicate) return;
    const timer = setTimeout(() => {
      setSaved({
        text,
        metadata: Object.fromEntries(rows.map((row) => [row.key, row.value])),
        updated: new Date().toLocaleTimeString(),
      });
      toast("saved");
    }, 500);
    return () => clearTimeout(timer);
  }, [text, rows, dirty, duplicate, toast]);
  return (
    <Iris.Joined direction="vertical">
      <Iris.Joined>
        <Iris.Cell className="grow">Notes.txt</Iris.Cell>
        <Iris.Cell role="status">
          {duplicate ? "Duplicate key" : dirty ? "Editing…" : "Saved"}
        </Iris.Cell>
        <Iris.Menu>
          <Iris.MenuTrigger asChild>
            <Iris.IconButton label="File actions" icon="more" />
          </Iris.MenuTrigger>
          <Iris.MenuContent>
            <Iris.MenuItem asChild>
              <a
                href={
                  "data:text/plain;charset=utf-8," + encodeURIComponent(text)
                }
                download="Notes.txt"
              >
                download text <DownloadSimpleIcon aria-hidden="true" />
              </a>
            </Iris.MenuItem>
            <Iris.MenuItem asChild>
              <a
                href={
                  "data:application/json;charset=utf-8," +
                  encodeURIComponent(JSON.stringify(saved.metadata))
                }
                download="Notes.json"
              >
                download saved metadata{" "}
                <DownloadSimpleIcon aria-hidden="true" />
              </a>
            </Iris.MenuItem>
          </Iris.MenuContent>
        </Iris.Menu>
      </Iris.Joined>
      <Iris.KeyValueEditor
        name="metadata"
        value={rows}
        onValueChange={setRows}
      />
      <Iris.TextArea
        aria-label="Text"
        rows={10}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <Iris.Split size="small">
        <Iris.Cell>added on</Iris.Cell>
        <Iris.Cell>17 May 2026</Iris.Cell>
      </Iris.Split>
      <Iris.Split size="small">
        <Iris.Cell>last updated</Iris.Cell>
        <Iris.Cell>{saved.updated}</Iris.Cell>
      </Iris.Split>
    </Iris.Joined>
  );
}

export function CollectionSettings() {
  const { toast } = Iris.useToast();
  const [saved, setSaved] = useState({
    title: "Printed matter",
    slug: "printed-matter",
  });
  const [fields, setFields] = useState(saved);
  const [published, setPublished] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const [confirmation, setConfirmation] = useState("");
  const [version, setVersion] = useState(1);
  const dirty = saved.title !== fields.title || saved.slug !== fields.slug;
  if (deleted)
    return (
      <Iris.Joined>
        <Iris.Cell className="grow">Collection deleted</Iris.Cell>
        <Iris.Button onClick={() => setDeleted(false)}>Undo</Iris.Button>
      </Iris.Joined>
    );
  return (
    <Iris.Stack>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSaved(fields);
          toast("saved");
        }}
      >
        <Iris.Joined direction="vertical">
          <Iris.Cell>{saved.title} / settings</Iris.Cell>
          {(["title", "slug"] as const).map((key) => (
            <Iris.TextField
              key={key}
              name={key}
              label={key}
              required
              pattern={key === "slug" ? "[a-z0-9\\-]+" : ".*\\S.*"}
              value={fields[key]}
              onChange={(e) => setFields({ ...fields, [key]: e.target.value })}
            />
          ))}
          <Iris.Button type="submit" disabled={!dirty}>
            save
          </Iris.Button>
        </Iris.Joined>
      </form>
      <Iris.Joined direction="vertical">
        {published && (
          <Iris.Input
            readOnly
            aria-label="Example endpoint"
            value={"https://example.org/graphql/" + saved.slug + "/" + version}
            onFocus={(e) => e.target.select()}
          />
        )}
        <Iris.Joined equal>
          <Iris.Tooltip content="Preview a public collection endpoint">
            <Iris.Button
              onClick={() => {
                setPublished(!published);
                if (published) setVersion(version + 1);
              }}
            >
              {published ? "unpublish" : "publish"}
            </Iris.Button>
          </Iris.Tooltip>
          {published && (
            <Iris.ConfirmDialog
              trigger={<Iris.Button>regenerate key</Iris.Button>}
              title="Change the key?"
              description="Existing links will stop working."
              confirmLabel="Regenerate"
              onConfirm={() => setVersion(version + 1)}
            />
          )}
        </Iris.Joined>
      </Iris.Joined>
      <Iris.Dialog onOpenChange={() => setConfirmation("")}>
        <Iris.DialogTrigger asChild>
          <Iris.Button>delete collection</Iris.Button>
        </Iris.DialogTrigger>
        <Iris.DialogContent>
          <Iris.DialogTitle>Delete collection?</Iris.DialogTitle>
          <Iris.DialogDescription>
            Type “{saved.title}” to confirm.
          </Iris.DialogDescription>
          <Iris.Input
            aria-label="Confirm title"
            autoComplete="off"
            value={confirmation}
            onChange={(e) => setConfirmation(e.target.value)}
          />
          <Iris.Joined equal>
            <Iris.DialogClose asChild>
              <Iris.Button>Cancel</Iris.Button>
            </Iris.DialogClose>
            <Iris.Button
              disabled={
                confirmation.toLowerCase() !== saved.title.toLowerCase()
              }
              onClick={() => {
                setConfirmation("");
                setDeleted(true);
              }}
            >
              Delete
            </Iris.Button>
          </Iris.Joined>
        </Iris.DialogContent>
      </Iris.Dialog>
    </Iris.Stack>
  );
}

CollectionGrid.storyName = "Collection grid";
Locus.storyName = "Locus command palette";
AddContent.storyName = "Add content";
ContentEditor.storyName = "Content editor";
CollectionSettings.storyName = "Collection settings";

# @auspices/iris

A flat, outlined React 19 design system. The library ships ESM, TypeScript declarations and one stylesheet compiled with Panda. Radix supplies the interactive behavior. There is no styling runtime, provider, CSS registry or reset to install.

## Run locally

Use Node 24 and npm. Run `npm ci` and `npm start` in this directory. Open [Storybook](http://localhost:6007/?path=/story/iris--overview), the [size comparison](http://localhost:6007/?path=/story/iris-sizing--scale), [archive layout](http://localhost:6007/?path=/story/iris-sizing--archive) or [plotter](http://localhost:6007/?path=/story/iris--plotter).

Run `npm run build` then `npm pack` for a local installable tarball. Install the tarball in a consuming app with `npm install /path/to/auspices-iris-0.1.0.tgz`.

## Next.js and React Server Components

Import the stylesheet once in the root layout. Use the same component imports on the server and client.

```tsx
// app/layout.tsx
import "@auspices/iris/styles.css"
import type { ReactNode } from "react"

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-iris-size="small">
      <body>{children}</body>
    </html>
  )
}
```

```tsx
// app/page.tsx
import { Button, Joined, Select, Stack, TextField } from "@auspices/iris"

export default function Page() {
  return (
    <form>
      <Stack>
        <TextField name="title" label="Title" required />
        <Joined>
          <Select
            aria-label="Format"
            name="format"
            defaultValue="svg"
            options={[
              { value: "svg", label: "SVG" },
              { value: "png", label: "PNG" },
            ]}
          />
          <Button type="submit">Export</Button>
        </Joined>
      </Stack>
    </form>
  )
}
```

The root barrel has no client directive. Layout, native fields and tables render on the server. Interactive exports keep their own `"use client"` boundaries in the distributed files. Pass serializable props from a Server Component. Put state, event callbacks and controlled interactions in a Client Component. Use `asChild` on a trigger or close control to compose it with one Iris button.

[The App Router example](examples/next/app/page.tsx) uses a server-rendered search form with a real query, a table, a select and a dialog. Its local file dependency installs a copy of the package. Run `npm run test:next` to refresh that copy and build the example, then `npm --prefix examples/next run dev` to explore it.

## Sizing and color

Set `size` on individual controls, `Joined`, `Stack` or `Grid`. Descendants inherit the nearest size through CSS. Set `data-iris-size` on the document for a site-wide default, including content portaled to the body. If only a local section is compact, also pass its size to the `Select` or portaled content such as `MenuContent`.

| Size | Below 48em | From 48em | Vertical × horizontal padding | Use |
| --- | --- | --- | --- | --- |
| xsmall | 12px | 12px | 2 × 6px | Dense metadata |
| small | 12px | 14px | 4 × 8px | Archive navigation and tables, Eos small |
| medium | 14px | 16px | 8 × 16px | Iris default |
| large | 16px | 18px | 12 × 24px | Eos default |

Values above assume a 16px root. Sizes use rem and respect the host page. Leave `data-iris-theme` unset for system colors, or set it on `html` to `light` or `dark`. Override `--iris-ink`, `--iris-paper`, `--iris-accent`, `--iris-font` or `--iris-z-index` in application CSS. Iris styles live in the `iris` cascade layer. Host styles outside a layer take precedence.

### Theme tokens

The **Theme** stories explain the Iris CSS variables. Compare [light and dark colors](http://localhost:6007/?path=/story/theme--colors), try [tag colors](http://localhost:6007/?path=/story/theme--tag-colors), change [type and spacing](http://localhost:6007/?path=/story/theme--type-and-spacing), and inspect [control sizes](http://localhost:6007/?path=/story/theme--control-sizes). Try local overrides for [field widths](http://localhost:6007/?path=/story/theme--field-widths), then set [overlay layers](http://localhost:6007/?path=/story/theme--overlay-layers) on the document to include portals.

Active switches use the original Eos `--iris-accent` (#6fdd00 in light mode and #23cf00 in dark mode). Focus rings and active [file selection](http://localhost:6007/?path=/story/theme--file-selection) use `--iris-focus` (#0063d9) in both themes. Selected filenames return to `--iris-subtle` when the grid loses focus.

### Tags

Use [Tag](http://localhost:6007/?path=/story/components-content--tag) for categories and metadata. The text determines a stable background color. For a link, supply the category as `label`. Use `tone="neutral"` for the former Badge use case. It follows `--iris-ink` and `--iris-subtle` in either theme.

```tsx
<Tag>Drawing</Tag>
<Tag tone="neutral">Draft</Tag>
<Tag label="Print"><a href="/prints">Print</a></Tag>
```

## Component guide

Open **Components** in Storybook to find a live example for each export. Select **Code** below the preview to copy the TSX with its imports. On narrow screens open the addon panel at the top right, then select **Code**. Compound parts appear in their working parent. For example, [DialogClose](http://localhost:6007/?path=/story/components-dialogs--dialog-close) includes a trigger, title and action.

See [the full Eos migration and Radix inventory](COMPONENTS.md) for the public names. See [stories](stories) for examples. Use `Joined` to share borders, `Stack` to space elements, and `Split` for a two-column row. Components accept native props and CSS overrides. The archive example uses `Table` and `DefinitionList` with semantic children.

Sliders and progress fill the cell edge to edge. Use `<Slider label="Opacity" value={[opacity]} readout={opacity + "%"} onValueChange={([v]) => setOpacity(v)} />` for a labeled slider. `UploadProgress` displays a label and percentage. Menu panels default to small, with explicit size overrides available.

### Joined grids

Pass `columns={3}` for three equal columns, or use a CSS track list to mix proportional and content-sized columns. Each outlined control occupies one cell. Adjacent outlines share one pixel on both axes.

```tsx
<Joined columns="max-content 1fr auto">
  <Cell span="full">Paper size</Cell>
  <Label htmlFor="width">Width</Label>
  <Input id="width" type="number" defaultValue={210} />
  <Cell rowSpan={2}>mm</Cell>
  <Label htmlFor="height">Height</Label>
  <Input id="height" type="number" defaultValue={297} />
</Joined>
```

Use `span={2}`, `span="full"` or `rowSpan={2}` on a `Cell` or a nested `Joined`. Other direct children can use native grid placement such as `style={{ gridColumn: "span 2" }}`. Add `direction="responsive"` to stack the children in source order below 48em. Nested groups keep their own layout.

Try the [dimensions form](http://localhost:6007/?path=/story/layout-joined--dimensions-form), [photo control panel](http://localhost:6007/?path=/story/layout-joined--control-panel), [responsive edition editor](http://localhost:6007/?path=/story/layout-joined--responsive-edition) and [auto-fitting contact sheet](http://localhost:6007/?path=/story/layout-joined--contact-sheet). Each story's Code panel includes the imports.

### Joined dialogs and tables

`DialogContent` joins its children vertically. Give each row an outline with `DialogTitle`, `DialogDescription`, `Cell` or a control. Wrap form contents in `<Joined direction="vertical">` and use `<Joined equal>` for side-by-side actions.

Place [TableButton](http://localhost:6007/?path=/story/components-layout--table-button) or [TableLink](http://localhost:6007/?path=/story/components-layout--table-link) directly inside a `th` or `td` as its only child. The hit area and keyboard focus ring cover the whole cell, including padding. Keep the sorting state on the header.

```tsx
<th scope="col" aria-sort={ascending ? "ascending" : "descending"}>
  <TableButton onClick={() => setAscending(!ascending)}>Year</TableButton>
</th>
<td><TableLink href="/works/transit">Transit</TableLink></td>
```

The [edition inventory](http://localhost:6007/?path=/story/examples--complex-table) combines grouped headers, sorting, search, availability filters and totals. Click a work to preview it or a medium to filter.

### Gaea examples

These [interactive stories](stories/Gaea.stories.tsx) use local state. They illustrate how to compose Iris for Gaea without a backend. Gaea currently runs React 18 and Eos 5. Iris requires React 19.

| Example | Pattern |
| --- | --- |
| [Collections](http://localhost:6007/?path=/story/examples-gaea--collections) | Find or create, confirm, and paginate with `getPageHref`. The example uses hash links to keep the story open. |
| [Collection grid](http://localhost:6007/?path=/story/examples-gaea--collection-grid) | Click or Space selects. Double-click or Enter calls `FileGrid.onOpen`. Per-file `actions` render beside the tile for reordering and removal with undo. |
| [Locus](http://localhost:6007/?path=/story/examples-gaea--locus) | Open with ⌘K or Ctrl+K in the preview. Type to filter, use arrows to move, Enter to choose and Escape to dismiss. |
| [Capture](http://localhost:6007/?path=/story/examples-gaea--capture) | Choose multiple destinations across filtered results. |
| [Add content](http://localhost:6007/?path=/story/examples-gaea--add-content) | Enter text or drop or choose multiple files. Upload progress is simulated. No file contents leave the browser. |
| [Content editor](http://localhost:6007/?path=/story/examples-gaea--content-editor) | Edit text and metadata, debounce updates, reject duplicate keys and download the saved record. |
| [Collection settings](http://localhost:6007/?path=/story/examples-gaea--collection-settings) | Track changes, preview publishing and require a matching title to confirm deletion. |
| [Account](http://localhost:6007/?path=/story/examples-gaea--account) | Join read-only fields and a scoped theme switch. |

## Icons

`IconButton` accepts a built-in name such as `icon="close"` or an SVG element. Give the button an accessible `label`. The [icon examples](http://localhost:6007/?path=/story/composition--icons) use Phosphor Light at medium size and Regular for smaller controls.

Install `@phosphor-icons/react` in your app if you want Phosphor. Use its server entry point for React Server Components.

```tsx
import { MagnifyingGlassIcon } from "@phosphor-icons/react/ssr"
import { IconButton } from "@auspices/iris"

export function SearchButton() {
  return <IconButton type="submit" label="Search" icon={<MagnifyingGlassIcon weight="light" />} />
}
```

## Notifications

Mount `<Toaster>{children}</Toaster>` once in your app layout. Any client descendant can call `useToast()`. See [the working Next.js example](examples/next/app/bookmark.tsx) and [the queue demo](http://localhost:6007/?path=/story/feedback--toast-queue).

```tsx
"use client"

import { Button, useToast } from "@auspices/iris"

export function Save({ save }: { save: () => Promise<void> }) {
  const { toast, update } = useToast()

  async function handleSave() {
    const id = toast({ title: "Saving…", tone: "loading" })
    try {
      await save()
      update(id, { title: "Saved", tone: "success" })
    } catch {
      update(id, { title: "Save failed", tone: "error" })
    }
  }

  return <Button onClick={handleSave}>Save</Button>
}
```

- `toast("Saved")` returns an ID. An object can also specify a description, duration in milliseconds, tone, or an action with a label and click handler.
- `update(id, message)` replaces the message and restarts its timer. Updating a dismissed message has no effect. `dismiss(id)` removes one message and `dismiss()` clears the queue.
- Three messages display at once by default. Timers start on display. Loading messages persist until updated or dismissed. Other messages last five seconds. Use `limit`, `position` and `duration` on the toaster to customize these defaults.
- The underlying Toast components are also exported for custom layouts. F8 moves focus to the viewport. Radix handles announcements, swipe dismissal, Escape and pause on hover or focus.

## Development

- `npm run check` type-checks source, Panda styles, stories and tests.
- `npm run css` regenerates CSS after style changes. For continuous updates use `npm run css -- --watch` alongside Storybook.
- `npm run build` emits the package into `dist`. Panda compiles the namespaced rules in [styles](styles) at build time. All variants ship without scanning the consumer.
- `npm run build:storybook` generates the static catalog.
- `npx playwright install chromium` installs the browser once. `npm test` exercises the catalog. `npm run test:next` separately checks production rendering, form submission without JavaScript, and hydration.

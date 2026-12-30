# Iris

Iris is a React 19 design system for building flat, outlined interfaces. Use `Joined` to share a single border between controls, rows and grids. Use `Stack` when you want space between them.

[Migration from Eos](MIGRATION.md) · [Component reference](COMPONENTS.md) · [Next.js](#nextjs-and-react-server-components) · [Storybook](https://auspices-iris.netlify.app/) · [Agent guide](#coding-agents)

## Install

Install Iris in a project using React and React DOM 19. To try an unreleased checkout, use the [local tarball](#explore-storybook).

```sh
npm install @auspices/iris
```

Import the stylesheet once at the application entry point. Iris ships ES modules, TypeScript declarations and a single CSS file compiled with Panda. Radix handles interactions. Your app needs no Panda configuration, CSS registry or global theme provider.

```tsx
import "@auspices/iris/styles.css"
import { Button, Joined, TextField } from "@auspices/iris"

export function Search() {
  return (
    <form method="get">
      <Joined size="small">
        <TextField label="Search" type="search" name="q" />
        <Button type="submit">Find</Button>
      </Joined>
    </form>
  )
}
```

## Coding agents

The [Iris skill](skills/iris/SKILL.md) covers layout decisions, accessibility, theme tokens and React Server Components. To use it in a consuming project, copy the skill from a package build that includes it. For example, in a project that discovers skills under `.agents/skills`, run

```sh
mkdir -p .agents/skills/iris
cp node_modules/@auspices/iris/skills/iris/SKILL.md .agents/skills/iris/
```

You can also point a project instruction directly at `node_modules/@auspices/iris/skills/iris/SKILL.md`. Refresh a copied skill when upgrading Iris.

For exact API details, query the installed version from the app directory. These commands read local JSON without starting Storybook.

```sh
node -p "JSON.stringify(require('@auspices/iris/components.json').components.TableButton, null, 2)"
node -p "require('@auspices/iris/patterns.json').patterns['feedback--toast-queue'].example"
node -p "require('@auspices/iris/tokens.json').tokens['--iris-focus']"
```

The same reference ships in `dist/agents/` and is served at the Storybook root. The hosted build follows `main`, which can be ahead of the installed package.

| File | Contents |
| --- | --- |
| [llms.txt](https://auspices-iris.netlify.app/llms.txt) | Index with a [focused page for each export](https://auspices-iris.netlify.app/reference/Joined.md) |
| [llms-full.txt](https://auspices-iris.netlify.app/llms-full.txt) | Skill, types, tokens, component reference and pattern examples |
| [components.json](https://auspices-iris.netlify.app/components.json) | Exports by name with JSDoc, props, exclusive variants, defaults, client boundaries and TSX |
| [patterns.json](https://auspices-iris.netlify.app/patterns.json) | Existing Patterns stories by ID with component lists and complete TSX. The icons example uses the optional Phosphor package. |
| [tokens.json](https://auspices-iris.netlify.app/tokens.json) | CSS variables by name with usage, selector, media query, value and fallback where applicable |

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

Values above assume a 16px root. Sizes use rem and respect the host page. Leave `data-iris-theme` unset for system colors, or set it on `html` to `light` or `dark`. Override `--iris-primary`, `--iris-background`, `--iris-accent`, `--iris-font` or `--iris-z-index` in application CSS. Iris styles live in the `iris` cascade layer. Host styles outside a layer take precedence.

### Theme tokens

The **Foundations → Theme** stories explain the Iris CSS variables. Compare [light and dark colors](https://auspices-iris.netlify.app/?path=/story/theme--colors), try [tag colors](https://auspices-iris.netlify.app/?path=/story/theme--tag-colors), change [type and spacing](https://auspices-iris.netlify.app/?path=/story/theme--type-and-spacing), and inspect [control sizes](https://auspices-iris.netlify.app/?path=/story/theme--control-sizes). Try local overrides for [field widths](https://auspices-iris.netlify.app/?path=/story/theme--field-widths), then set [overlay layers](https://auspices-iris.netlify.app/?path=/story/theme--overlay-layers) on the document to include portals.

Use `--iris-primary` for text, `--iris-secondary` for supporting text, `--iris-tertiary` for disabled controls and `--iris-hint` for highlights. Outlines use `--iris-border`, which defaults to the primary color. Invalid fields, alerts and error toasts share `--iris-danger`.

Active switches use the original Eos `--iris-accent` (#6fdd00 in light mode and #23cf00 in dark mode). Focus rings and active [file selection](https://auspices-iris.netlify.app/?path=/story/theme--file-selection) use `--iris-focus` (#0063d9) in both themes. Selected filenames return to `--iris-hint` when the grid loses focus.

### Tags

Use [Tag](https://auspices-iris.netlify.app/?path=/story/components-content--tag) for categories and metadata. The text determines a stable background color. For a link, supply the category as `label`. Use `tone="neutral"` for the former Badge use case. It follows `--iris-primary` and `--iris-hint` in either theme.

```tsx
<Tag>Drawing</Tag>
<Tag tone="neutral">Draft</Tag>
<Tag label="Print"><a href="/prints">Print</a></Tag>
```

## Explore Storybook

Use Node 24 and npm. Run `npm ci` and `npm start` in this directory to start [local Storybook](http://localhost:6007/?path=/story/iris--overview). The links below open the hosted catalog.

- **Foundations** introduces Iris, compares [sizes](https://auspices-iris.netlify.app/?path=/story/iris-sizing--scale) and explains [theme tokens](https://auspices-iris.netlify.app/?path=/story/theme--colors).
- **Components** has a working example for each export, including the parts of compound controls.
- **Patterns** shows how controls work together, from [joined grids](https://auspices-iris.netlify.app/?path=/story/layout-joined--dimensions-form) to [form validation](https://auspices-iris.netlify.app/?path=/story/forms-editing--validation).
- **Examples** includes the [archive](https://auspices-iris.netlify.app/?path=/story/iris-sizing--archive), [inventory table](https://auspices-iris.netlify.app/?path=/story/examples--complex-table), [plotter](https://auspices-iris.netlify.app/?path=/story/iris--plotter) and [Gaea workflows](https://auspices-iris.netlify.app/?path=/story/examples-gaea--collections).

Run `npm pack` for a local installable tarball. In the consuming app, run `npm install` with the path to the tarball printed by that command.

## Component guide

Open **Components** in Storybook to find a live example for each export. Select **Code** below the preview to copy the TSX with its imports. On narrow screens open the addon panel at the top right, then select **Code**. Compound parts appear in their working parent. For example, [DialogClose](https://auspices-iris.netlify.app/?path=/story/components-dialogs--dialog-close) includes a trigger, title and action.

See the [Eos migration guide](MIGRATION.md), [component map](COMPONENTS.md) and [story source](stories). Use `Joined` to share borders, `Stack` to space elements, and `Split` for a two-column row. Components accept native props and CSS overrides. The archive example uses `Table` and `DefinitionList` with semantic children.

Sliders and progress fill the cell edge to edge. Use `<Slider label="Opacity" value={[opacity]} readout={opacity + "%"} onValueChange={([v]) => setOpacity(v)} />` for a labeled slider. `UploadProgress` displays a label and percentage. Menu panels default to small, with explicit size overrides available.

### Labeled fields

Use `TextField`, `TextAreaField` and `SelectField` for a visible label, a hint or an error. All three accept `label`, `description`, `error` and `direction`. The label sits above a text area and beside an input or select by default. Use `direction="vertical"` to put any label above its control.

Place fields directly inside `<Joined direction="vertical">` to align their horizontal labels. Set `--iris-label-width` on the group to change the starting width from 30%. The column grows to fit the widest label up to 50%. Hints, errors and vertical fields span the full row.

```tsx
import { Joined, SelectField, TextAreaField } from "@auspices/iris"

export function Details() {
  return (
    <Joined direction="vertical">
      <SelectField
        label="Visibility"
        name="visibility"
        defaultValue="public"
        options={[
          { label: "Public", value: "public" },
          { label: "Unlisted", value: "unlisted" },
        ]}
      />
      <TextAreaField label="Notes" name="notes" rows={4} />
    </Joined>
  )
}
```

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

Try the [dimensions form](https://auspices-iris.netlify.app/?path=/story/layout-joined--dimensions-form), [photo control panel](https://auspices-iris.netlify.app/?path=/story/layout-joined--control-panel), [responsive edition editor](https://auspices-iris.netlify.app/?path=/story/layout-joined--responsive-edition) and [auto-fitting contact sheet](https://auspices-iris.netlify.app/?path=/story/layout-joined--contact-sheet). Each story's Code panel includes the imports.

### Definition lists

Use alternating `dt` and `dd` children in [DefinitionList](https://auspices-iris.netlify.app/?path=/story/components-layout--definition-list) to align terms in one column. To group related values, put another list inside a `dd`.

```tsx
<DefinitionList>
  <dt>Title</dt>
  <dd>Study</dd>
  <dt>Year</dt>
  <dd>2026</dd>
</DefinitionList>
```

For [metadata stored as rows](https://auspices-iris.netlify.app/?path=/story/layout--nested-definitions), the optional `definitions` prop fits each term to its content up to 45% of the row width. If a wrapper forwards `definitions` and supplies its own children, the children take precedence.

```tsx
<DefinitionList
  size="small"
  definitions={[
    { term: "Title", definition: "Study", href: "/works/study" },
    {
      term: "Edition",
      definitions: [
        { term: "Prints", definition: 12 },
        { term: "Proofs", definition: 0 },
      ],
    },
    { term: "Actions", definition: <Button>Save</Button> },
  ]}
/>
```

Use `definition` for a value or control and `definitions` for a nested group. Add `href` to turn a value into a full-cell link. For custom navigation, pass your own link as the value. Supply a stable `key` on rows that can move. Null, undefined, boolean and empty string values are omitted, as are groups with no remaining rows. Numeric zero stays visible.

### Joined dialogs and tables

`DialogContent` joins its children vertically. Give each row an outline with `DialogTitle`, `DialogDescription`, `Cell` or a control. Wrap form contents in `<Joined direction="vertical">` and use `<Joined equal>` for side-by-side actions.

Place [TableButton](https://auspices-iris.netlify.app/?path=/story/components-layout--table-button) or [TableLink](https://auspices-iris.netlify.app/?path=/story/components-layout--table-link) directly inside a `th` or `td` as its only child. The hit area and keyboard focus ring cover the whole cell, including padding. Keep the sorting state on the header.

```tsx
<th scope="col" aria-sort={ascending ? "ascending" : "descending"}>
  <TableButton onClick={() => setAscending(!ascending)}>Year</TableButton>
</th>
<td><TableLink href="/works/transit">Transit</TableLink></td>
```

The [edition inventory](https://auspices-iris.netlify.app/?path=/story/examples--complex-table) combines grouped headers, sorting, search, availability filters and totals. Click a work to preview it or a medium to filter.

### Gaea examples

These [interactive stories](stories/examples/Gaea.stories.tsx) use local state. They illustrate how to compose Iris for Gaea without a backend. Gaea currently runs React 18 and Eos 5. Iris requires React 19.

| Example | Pattern |
| --- | --- |
| [Collections](https://auspices-iris.netlify.app/?path=/story/examples-gaea--collections) | Find or create, confirm, and paginate with `getPageHref`. The example uses hash links to keep the story open. |
| [Collection grid](https://auspices-iris.netlify.app/?path=/story/examples-gaea--collection-grid) | Click or Space selects. Double-click or Enter calls `FileGrid.onOpen`. Per-file `actions` render beside the tile for reordering and removal with undo. |
| [Locus](https://auspices-iris.netlify.app/?path=/story/examples-gaea--locus) | Open with ⌘K or Ctrl+K in the preview. Type to filter, use arrows to move, Enter to choose and Escape to dismiss. |
| [Capture](https://auspices-iris.netlify.app/?path=/story/examples-gaea--capture) | Choose multiple destinations across filtered results. |
| [Add content](https://auspices-iris.netlify.app/?path=/story/examples-gaea--add-content) | Enter text or drop or choose multiple files. Upload progress is simulated. No file contents leave the browser. |
| [Content editor](https://auspices-iris.netlify.app/?path=/story/examples-gaea--content-editor) | Edit text and metadata, debounce updates, reject duplicate keys and download the saved record. |
| [Collection settings](https://auspices-iris.netlify.app/?path=/story/examples-gaea--collection-settings) | Track changes, preview publishing and require a matching title to confirm deletion. |
| [Account](https://auspices-iris.netlify.app/?path=/story/examples-gaea--account) | Join read-only fields and a scoped theme switch. |

## Icons

`IconButton` accepts a built-in name such as `icon="close"` or an SVG element. Give the button an accessible `label`. Use `variant="floating"` for a menu or drag handle over a preview. Keep the default outline when the button shares an edge with another control. The [icon examples](https://auspices-iris.netlify.app/?path=/story/composition--icons) use Phosphor Light at medium size and Regular for smaller controls.

Install `@phosphor-icons/react` in your app if you want Phosphor. Use its server entry point for React Server Components.

```tsx
import { MagnifyingGlassIcon } from "@phosphor-icons/react/ssr"
import { IconButton } from "@auspices/iris"

export function SearchButton() {
  return <IconButton type="submit" label="Search" icon={<MagnifyingGlassIcon weight="light" />} />
}
```

## Notifications

Mount `<Toaster>{children}</Toaster>` once in your app layout. Any client descendant can call `useToast()`. See [the working Next.js example](examples/next/app/bookmark.tsx) and [the queue demo](https://auspices-iris.netlify.app/?path=/story/feedback--toast-queue).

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

Run `npm run verify` for the component suite and `node --test tests/release.test.mjs` for release checks. Every PR to `main` needs one [release label](PUBLISHING.md). Choose `semver:patch`, `semver:minor`, `semver:major` or `semver:none`. Actions sets the version and publishes after verification.

- `npm run check` type-checks source, Panda styles, stories and tests.
- `npm run css` regenerates CSS after style changes. For continuous updates use `npm run css -- --watch` alongside Storybook.
- `npm run build` emits the package into `dist`. Panda compiles the namespaced rules in [styles](styles) at build time. All variants ship without scanning the consumer.
- `npm run build` also generates the agent references from source, the Storybook index and compiled CSS. Run it again after editing the stories, docs or tokens during a dev session.
- `npm run build:storybook` generates the static catalog and reference files. Run `npm run test:agents` after that build to validate the static files and compile examples against an npm tarball.
- `npx playwright install chromium` installs the browser once. `npm test` exercises the catalog. `npm run test:next` separately checks production rendering, form submission without JavaScript, and hydration.

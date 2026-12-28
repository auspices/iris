---
name: iris
description: Build or review React interfaces with @auspices/iris, migrate Eos screens, or fix Iris layout, theming and Server Component issues. Use when the project uses Iris or the user requests it.
---

# Iris

## Find the relevant example

Start with the installed version. From the consuming app, look in `node_modules/@auspices/iris/dist/agents/` or resolve the JSON by package name. In the Iris repository, run `npm run build` to populate `dist/agents/`.

```sh
node -p "JSON.stringify(require('@auspices/iris/components.json').components.Joined, null, 2)"
node -p "Object.keys(require('@auspices/iris/patterns.json').patterns).join('\n')"
node -p "require('@auspices/iris/patterns.json').patterns['forms-editing--validation'].example"
```

- For a control, look up its exact export name in `components.json`. Check required props, variants, defaults, and the example in its parent. The installed TypeScript declarations are authoritative for native attributes and event types.
- For a screen, start with a related pattern. Try `layout-joined--dimensions-form` for a grid, `media--files` for selection, or `feedback--toast-queue` for asynchronous feedback.
- For styling, inspect `tokens.json` for actual values, media queries and fallbacks. For an Eos migration read `MIGRATION.md` and the component map in `COMPONENTS.md` at the package root.
- If local references are unavailable, use the [online index](https://auspices-iris.netlify.app/llms.txt). Check the version before copying an API from a newer build.

## Compose one outline

Group related controls into a continuous rectangle. Use `Joined` for a row and `direction="vertical"` for a column. Use `Cell` for text that belongs to the outline. Reserve `Stack` for intentional space between independent groups.

For example, this form separates the label, field and actions and leaves the button unable to submit.

```tsx
<Stack>
  <Cell>Email</Cell>
  <Input />
  <Button>Subscribe</Button>
</Stack>
```

Keep the field associated with its label and share the edge with the submit button.

```tsx
import { Button, Joined, TextField } from "@auspices/iris"

export function Subscribe() {
  return (
    <form method="post">
      <Joined direction="vertical">
        <TextField label="Email" type="email" name="email" required />
        <Button type="submit">Subscribe</Button>
      </Joined>
    </form>
  )
}
```

- For aligned form rows use `Joined columns="max-content 1fr auto"`. Use `span="full"` for a heading. Set `direction="responsive"` to stack in source order below 48em. Avoid manual negative margins and extra borders.
- Use `TextField`, `TextAreaField` and `SelectField` for labeled controls with hints and application errors. Keep `Input`, `TextArea` and `Select` for custom rows.
- Use `FormMessage` directly after a control or its joined row for validation. Keep errors visible without hover.
- `DialogContent` already joins rows vertically. Include `DialogTitle`, group actions in `<Joined equal>` and use `asChild` on a trigger or close around one button. Avoid nested buttons.
- Use semantic table markup. A sole `TableButton` or `TableLink` in a `th` or `td` covers the whole cell. Put `aria-sort` on the header.
- Use `ButtonLink` for navigation, `Toggle` for persistent pressed state and `IconButton` with a meaningful label for compact actions. Use `variant="floating"` for handles over a file preview. Use `Tag tone="neutral"` for metadata.
- Use `FileTile` for an action, `FileLink` for navigation and `FileGrid` for multi-selection. Pass an `Image` or `Placeholder` as the preview. Each tile centers the image in a square and scales it down to fit.
- Prefer existing Iris controls and their native props. Check the reference before adding a wrapper, copying Eos props or styling a private class.

## Integrate and verify

Import `@auspices/iris/styles.css` once in the app entry or Next.js root layout. Keep static layout, forms and tables on the server. A client export can receive serializable props from a Server Component. Put hooks, callbacks and browser state in the smallest practical client module.

Inherit size from a group. Use small for archive views, xsmall for dense metadata, medium for the default and large to match Eos. Apply site-wide size and theme on html so portals inherit them. Leave the theme attribute unset for system colors. Use accent for active switches, focus for keyboard focus and selected filenames, and danger for errors.

Type-check the result. Inspect the composed screen at phone and desktop widths for doubled edges and broken labels. Check keyboard activation, focus return after dismissing an overlay, and any loading, invalid or disabled states the task affects.

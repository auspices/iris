# Migrating from Eos to Iris

Start with one form or panel. You can keep Eos in the rest of the app while you migrate. The [component map](COMPONENTS.md#eos-migration) lists replacements for each Eos component.

## 1. Set up the host

Iris requires React and React DOM 19. Upgrade both together before adopting Iris in a React 18 application. Install [`@auspices/iris`](README.md#install) and import `@auspices/iris/styles.css` once. Keep the Eos theme provider and style registry while Eos still needs them.

In Next.js, put the stylesheet import in the root layout. Replace Eos imports from `@auspices/eos`, `/client`, `/server` and `/theme` with named component imports from `@auspices/iris` and CSS variables for theme values. Layouts, inputs and tables can stay in Server Components. Move event handlers, state and hooks such as `useToast` into client components. See the [App Router example](examples/next/app).

## 2. Preserve spacing and size

Eos `Stack` joins borders by default. Iris `Stack` adds a gap. Use `Joined` for outlined rows and columns, and specify the vertical direction for the outer column.

**Eos**

```tsx
import { Button, Field, Stack } from "@auspices/eos"

export function EditTitle() {
  return (
    <form>
      <Stack>
        <Field label="Title" input={{ name: "title", required: true }} />
        <Stack direction="horizontal">
          <Button type="reset">Reset</Button>
          <Button type="submit">Save</Button>
        </Stack>
      </Stack>
    </form>
  )
}
```

**Iris**

```tsx
import { Button, Joined, TextField } from "@auspices/iris"

export function EditTitle() {
  return (
    <form>
      <Joined direction="vertical" size="large">
        <TextField label="Title" name="title" required />
        <Joined equal>
          <Button type="reset">Reset</Button>
          <Button type="submit">Save</Button>
        </Joined>
      </Joined>
    </form>
  )
}
```

| Eos behavior | Iris equivalent |
| --- | --- |
| Default control size | `size="large"` |
| `variant="small"` or compact archive layout | `size="small"` |
| Default vertical stack with shared borders | `<Joined direction="vertical">` |
| Horizontal stack with shared borders | `<Joined>` |
| Vertical on mobile and horizontal on desktop | `<Joined direction="responsive">` switches at 48em |
| Positive stack spacing | `<Stack gap="small">`, `medium` or `large` |
| Styled System props such as `mt`, `width` or responsive arrays | Native `className`, CSS media queries or `style` |

Iris defaults to `medium`. Set `data-iris-size="large"` on `html` to match Eos across the application, including portals. A local size on a wrapper applies to its descendants. Pass the size to portaled controls explicitly when they need a local override.

## 3. Update form state

`Button` defaults to `type="button"`. Give submit buttons an explicit type. Use `ButtonLink` for navigation and `Toggle` for pressed state.

| Eos | Iris |
| --- | --- |
| `<Field label="Email" input={{ type: "email" }} />` | `<TextField label="Email" type="email" />` |
| `<ClearableInput value={q} onChange={setQ} />` | `<ClearableInput value={q} onValueChange={setQ} />` covers typing and clearing |
| `Select` with a numeric or boolean value and `onChange` | Use a nonempty string for each option, then convert back in `onValueChange` |
| `KeyValueEditor` with a record | Store an array of `{ id, key, value }` rows and keep IDs stable while editing keys |

For example, a numeric page size can stay numeric in your application.

```tsx
"use client"

import { useState } from "react"
import { Select } from "@auspices/iris"

export function PageSize() {
  const [count, setCount] = useState(25)
  return (
    <Select
      aria-label="Rows per page"
      options={[25, 50, 100].map(n => ({ label: String(n), value: String(n) }))}
      value={String(count)}
      onValueChange={value => setCount(Number(value))}
    />
  )
}
```

Use `TextField`, `TextAreaField` and `SelectField` with `description` and `error` for application messages. Pass `label` to associate the caption with the control. Use `TextAreaField` for an Eos multiline input and `SelectField` for an Eos select with a visible label. For constraint validation, wrap each named field in `FormField` inside a `Form`. Place `FormMessage` immediately after the input or joined label and input row. The message shares their outline. See [the form examples](stories/components/Forms.stories.tsx).

## 4. Replace overlays and notifications

Compose `Modal` with `Dialog`, `DialogTrigger`, `DialogContent`, `DialogTitle` and `DialogDescription`. Use `DialogTrigger asChild` around your button to keep one focusable element. The same pattern works for `Dropdown` → `Menu` and `Popper` → `Popover`. Check that Escape returns focus to the trigger.

Mount one `Toaster` around the application in place of the Eos alerts provider and viewport. Inside a client component, replace `useAlerts()` with `useToast()`.

| Eos | Iris |
| --- | --- |
| `sendNotification({ body: "Saved", ttl: 3000 })` | `toast({ title: "Saved", duration: 3000 })` |
| `sendError({ body: "Save failed" })` | `toast({ title: "Save failed", tone: "error" })` |
| Inline `Alert` | `<Notice role="alert">Save failed</Notice>` |

For a pending upload, keep the ID returned by `toast` and [update it in place](README.md#notifications). Use a string for the title and put richer content in `description`.

## 5. Migrate the theme and remove Eos

Replace theme lookups such as `theme.colors.primary` with `var(--iris-primary)`. The same naming applies to `secondary`, `tertiary`, `hint`, `background`, `border`, `danger` and `accent`. Use `--iris-focus` for keyboard focus and active file selection. Eos `external` link styling belongs in application CSS.

Set `data-iris-theme="light"` or `"dark"` on `html`, or omit the attribute to follow the system. Use `Surface` for a local theme. Keep any page reset your application needs.

Check mobile widths, both themes, form submission and keyboard navigation. Search for remaining Eos imports, theme helpers and mixins. Remove `@auspices/eos` when the last consumer is gone. Remove the styled-components registry and dependencies only if nothing else uses them.

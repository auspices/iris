# Component guide

Start with [Migrating from Eos](MIGRATION.md) for installation, examples and behavior changes. For interactive examples, open [Storybook](https://auspices-iris.netlify.app/?path=/story/iris--overview).

## Eos migration

| Eos | Iris | Usage |
| --- | --- | --- |
| Alert | Notice | Inline status by default. Use `role="alert"` for errors. |
| Alerts | Toaster, useToast | Queue notifications, update a pending notification, undo, or dismiss. |
| AspectRatioBox | AspectRatio | Supply a numeric ratio, e.g. `4 / 3`, and optional pixel height limit. |
| Banner | Banner | Dismissible announcement with an optional callback. |
| Box | Box | Native div props and inherited size. |
| Button | Button, ButtonLink, Toggle | Use anchors for links, toggles for pressed state. Buttons default to type button. |
| Caret | Icon | Use up, down, left or right. |
| Cell | Cell | Shared outline and padding. |
| Clear | ClearableInput | Inset circular action. Clearing keeps focus on the input. |
| ClearableInput | ClearableInput | Use `onValueChange` for both typing and clearing. |
| Clickable | PlainButton | Native button behavior without cell padding. |
| Confirm | ConfirmDialog | Accessible confirmation with a cancel button and focus restoration. |
| ContextMenu | Menu, MenuTrigger, IconButton | Use `<MenuTrigger asChild><IconButton variant="floating" icon="more" label="Actions" /></MenuTrigger>` for the Eos handle. Use ContextMenu for right-click or long-press. |
| Divider | Separator | Horizontal or vertical. Set decorative to hide it from assistive technology. |
| Dropdown | Menu, MenuTrigger, MenuContent, MenuItem | Includes groups, labels, separators, checkbox and radio items. |
| Ellipsis | Icon | Use `name="more"`. Rotate 90 degrees for vertical dots. |
| EmptyFrame | Placeholder | Crossed empty frame, sized by the parent or aspect ratio. |
| Expandable | Disclosure, Accordion | Standalone content or grouped sections. Use `<DisclosureContent keepMounted>` to retain hidden children and their state. Hidden form fields still submit. |
| Field | TextField, TextAreaField, SelectField, Label, Input | Automatic ID and descriptions, or directly compose your own rows. |
| File | FileTile, FileLink, FileGrid | Choose an action, a link, or a keyboard-selectable collection. Images scale down to fit square previews. |
| Flyout | Submenu, SubmenuTrigger, SubmenuContent | Compose inside a menu. |
| GlobalStyles | Surface | Opt in to background, foreground and type on a subtree. The host controls its page reset. |
| Grid | Grid, Box | Responsive columns with `minWidth`. Use a Box for individual grid cells. |
| HTML | Prose | Pass JSX. For trusted, already sanitized markup the native React HTML prop remains available. |
| Image | Image | Required alt, native src, srcSet and sizes. |
| Input | Input, TextArea | Includes native file inputs. |
| KeyValueEditor | KeyValueEditor | Type a new key in the last row and press Tab or Enter to edit its value. Clear a key or use × to remove its row. Duplicate keys fail form validation. |
| KeyValueInput | KeyValueRow | Independent key and value input props. |
| Loading | LoadingCell | Busy cell with a reduced-motion-aware indicator. |
| Modal | Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose | Dialog rows share borders. Use Joined for groups of controls. |
| Mono | Code | Inline monospace. |
| MultiSelect | MultiSelect, FileGrid | Check several options or select a collection of tiles. Store IDs and resolve application payloads at the call site. |
| Pagination | Pagination | Pass a one-based page and page count. Choose `onPageChange` for buttons or `getPageHref` for links. |
| Pane | ActionList, ActionLabel, ActionItem | Standalone keyboard-navigable panel. Use MenuLabel for a popup header. |
| Pill | Tag, Cell | Use `<Tag tone="neutral">Draft</Tag>` for metadata or Cell for an outlined row. |
| Plus | Icon | Use `name="plus"`. |
| Popper | Popover, PopoverAnchor, PopoverTrigger, PopoverContent, PopoverClose | Compact panel aligned to the start of its trigger. Text fits its contents and forms get 18rem where space permits. Override placement with side, align and sideOffset. |
| ProgressBar | Progress | Native progress. Default maximum is 100. |
| Remove | IconButton, Icon | Use close or minus with an accessible label. |
| ResponsiveImage | Image | Width and height reserve space. Accepts placeholder, loading indicator and error fallback. |
| Select | Select | String values, disabled options, native form submission. |
| Skeleton | Skeleton | Reserve content space. |
| Spinner | Spinner | Twelve stepped spokes inherit the text color. Reduced motion keeps the indicator still. |
| Split | Split | Two children with a default 25/75 split. Adjust `--iris-split`. |
| Stack | Stack, Joined | Stack controls gaps. Joined shares outlines across rows, columns and [grids](https://auspices-iris.netlify.app/?path=/story/layout-joined--control-panel). Cell and nested Joined support span and rowSpan. |
| Tag | Tag | Text determines a stable color. Pass `tone="neutral"` for metadata or `label` for linked content. |
| Themer | ThemeSwitch, Surface | The host controls light, dark or system mode. Set `data-iris-theme` on html for overlays. |
| Tooltip | Tooltip | Wrap a focusable trigger and pass content. |
| Truncate | Truncate | Single line with ellipsis. |
| Upload | UploadProgress, Input | Display filename and percentage over the fill. File transfer stays in the host app. |

## Metadata

Use [DefinitionList](https://auspices-iris.netlify.app/?path=/story/components-layout--definition-list) with `dt` and `dd` children for aligned columns. Nest another list inside a `dd` to group values. The optional [`definitions` prop](https://auspices-iris.netlify.app/?path=/story/layout--nested-definitions) supports rows with individual term widths, full-cell links and embedded controls.

## Radix families

The table covers the component families in the installed `radix-ui` package. Iris exposes the parts used to compose its controls. It does not mirror every internal primitive prop. Native elements and CSS handle simple server-rendered primitives.

| Radix | Iris |
| --- | --- |
| AccessibleIcon | AccessibleIcon |
| Accordion | Accordion |
| AlertDialog | ConfirmDialog |
| AspectRatio | AspectRatio |
| Avatar | Avatar |
| Checkbox | Checkbox supports checked, unchecked and `"indeterminate"` for partial selection. |
| Collapsible | Disclosure |
| ContextMenu | ContextMenu |
| Dialog | Dialog |
| Direction | DirectionProvider |
| unstable_DismissableLayer | DismissableLayerProvider |
| DropdownMenu | Menu |
| Form | Form, FormField, FormControl, FormLabel, FormMessage, FormValidityState, FormSubmit |
| HoverCard | HoverCard, HoverCardTrigger, HoverCardContent |
| Label | Label |
| Menubar | MenuBar, MenuBarMenu, MenuBarTrigger, MenuBarContent, MenuBarItem |
| NavigationMenu | NavigationMenu, NavigationList, NavigationItem, NavigationTrigger, NavigationLink, NavigationContent |
| unstable_OneTimePasswordField | CodeInput |
| unstable_PasswordToggleField | PasswordInput |
| Popover | Popover |
| Portal | Portal |
| Progress | Progress |
| RadioGroup | RadioGroup, RadioButton |
| ScrollArea | ScrollArea |
| Select | Select |
| Separator | Separator |
| Slider | Slider |
| Slot | Slot |
| Switch | Switch |
| Tabs | Tabs, TabList, Tab, TabPanel |
| Toast | Toaster, useToast, ToastProvider, Toast, ToastTitle, ToastDescription, ToastClose, ToastAction, ToastViewport |
| Toggle | Toggle |
| ToggleGroup | ToggleGroup, ToggleItem |
| Toolbar | Toolbar, ToolbarButton, ToolbarLink, ToolbarToggleGroup, ToolbarToggleItem |
| Tooltip | Tooltip |
| VisuallyHidden | VisuallyHidden |

The three upstream families marked unstable may change with a Radix upgrade. Test them when updating the dependency.

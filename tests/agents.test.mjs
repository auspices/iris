import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { resolve, join } from "node:path";
import ts from "typescript";

const read = (file) => readFileSync(file, "utf8");
const manifest = (file) =>
  JSON.parse(read("dist/agents/" + file + ".json"))[file];

test("agent docs cover the public API and all pattern stories", async () => {
  const iris = await import("@auspices/iris");
  const components = manifest("components");
  const patterns = manifest("patterns");
  const tokens = manifest("tokens");
  const entries = Object.values(
    JSON.parse(read("storybook-static/index.json")).entries,
  );
  assert.deepEqual(Object.keys(components).sort(), Object.keys(iris).sort());
  assert.deepEqual(
    Object.keys(patterns).sort(),
    entries
      .filter((e) => e.title.startsWith("Patterns/"))
      .map((e) => e.id)
      .sort(),
  );
  assert.deepEqual(
    new Set(Object.keys(tokens)),
    new Set(read("dist/styles.css").match(/--iris-[\w-]+/g)),
  );
  assert.equal(tokens["--iris-label-width"].fallback, "30%");
  assert.ok(
    tokens["--iris-size"].values.some(
      (v) => v.media && v.selector.includes("small"),
    ),
  );
  assert.equal(components.Joined.module, "universal");
  assert.equal(components.Joined.props.direction.default, "horizontal");
  assert.equal(components.Toaster.props.duration.default, 5000);
  assert.equal(components.MenuContent.props.align.default, "start");
  assert.equal(components.Tooltip.props.delayDuration.default, 350);
  assert.equal(components.ScrollArea.props.type.default, "auto");
  assert.match(components.Checkbox.props.checked.type, /"indeterminate"/);
  assert.match(
    read("storybook-static/reference/Select.md"),
    /type SelectOption =/,
  );
  assert.equal(components.Icon.props.name.required, true);
  assert.equal(components.Dialog.module, "client");
  assert.equal(components.useToast.returns.toast.required, true);
  assert.ok(components.Pagination.variants.some((v) => v.getPageHref.required));
  assert.ok(
    components.Pagination.variants.some((v) => v.onPageChange.required),
  );
  for (const path of [
    "llms.txt",
    "llms-full.txt",
    "SKILL.md",
    "components.json",
    "tokens.json",
    "patterns.json",
  ]) {
    assert.equal(read("storybook-static/" + path), read("dist/agents/" + path));
  }
  for (const [key, c] of Object.entries(components)) {
    const story = entries.find((e) => e.id === c.url.split("/story/")[1]);
    assert.equal(story?.exportName, key === "useToast" ? "UseToast" : key);
    assert.ok(
      read("storybook-static/reference/" + key + ".md").includes(c.example),
    );
  }
});

test("closed disclosures retain server HTML only when requested", async () => {
  const { Disclosure, DisclosureContent } = await import("@auspices/iris");
  const { createElement: h } = await import("react");
  const { renderToStaticMarkup: render } = await import("react-dom/server");
  const closed = (props) =>
    render(h(Disclosure, null, h(DisclosureContent, props, "Notes")));
  assert.doesNotMatch(closed({}), /Notes/);
  const forced = closed({ forceMount: true });
  assert.match(forced, /Notes/);
  assert.doesNotMatch(forced, /iris-disclosure-mounted/);
  const kept = closed({ keepMounted: true, className: "custom" });
  assert.match(kept, /Notes/);
  assert.match(kept, /iris-disclosure-mounted custom/);
  assert.match(kept, /data-state="closed"/);
});

test("DefinitionList preserves explicit children and skips empty data", async () => {
  const { DefinitionList } = await import("@auspices/iris");
  const { createElement: h } = await import("react");
  const { renderToStaticMarkup: render } = await import("react-dom/server");
  const children = [h("dt", null, "Title"), h("dd", null, "Study")];
  const definitions = [{ term: "Year", definition: 2026 }];
  const native = render(h(DefinitionList, { id: "work" }, ...children));
  assert.match(native, /<dt>Title<\/dt><dd>Study<\/dd>/);
  assert.equal(
    render(h(DefinitionList, { id: "work", definitions }, ...children)),
    native,
  );
  assert.equal(render(h(DefinitionList, { definitions: [] })), "");
});

test("all examples compile as consumers of the npm tarball", () => {
  // Resolve third-party dependencies from the workspace but Iris only from the archive.
  const app = mkdtempSync(resolve("node_modules/.iris-consumer-"));
  try {
    writeFileSync(
      join(app, "package.json"),
      '{"private":true,"type":"module"}',
    );
    const dir = join(app, "node_modules/@auspices/iris");
    mkdirSync(dir, { recursive: true });
    const pack = execFileSync(
      "npm",
      ["pack", "--silent", "--ignore-scripts", "--pack-destination", app],
      { encoding: "utf8" },
    ).trim();
    execFileSync("tar", [
      "-xzf",
      join(app, pack),
      "-C",
      dir,
      "--strip-components=1",
    ]);
    const load = createRequire(join(app, "package.json"));
    const { components } = load("@auspices/iris/components.json");
    const { patterns } = load("@auspices/iris/patterns.json");
    assert.ok(load("@auspices/iris/tokens.json").tokens);
    assert.equal(
      read(join(dir, "skills/iris/SKILL.md")),
      read("skills/iris/SKILL.md"),
    );
    assert.equal(
      read(load.resolve("@auspices/iris/styles.css")),
      read("dist/styles.css"),
    );
    const files = Object.entries({ ...components, ...patterns }).map(
      ([name, { example }]) => {
        const path = join(app, name + ".tsx");
        writeFileSync(path, example);
        return path;
      },
    );
    // Compile a pre-existing wrapper against the packed public declarations.
    const wrapper = join(app, "definition-list-wrapper.tsx");
    writeFileSync(
      wrapper,
      `import { DefinitionList } from "@auspices/iris";
       import type { ComponentProps, JSX } from "react";
       interface Props extends ComponentProps<typeof DefinitionList> {
         titleText: string;
       }
       export function Metadata({ titleText, ...props }: Props) {
         return (
           <DefinitionList {...props}>
             <dt>Title</dt><dd>{titleText}</dd>
           </DefinitionList>
         );
       }
       const list: JSX.Element = DefinitionList({
         children: <><dt>Year</dt><dd>2026</dd></>,
       });`,
    );
    files.push(wrapper);
    const options = {
      jsx: ts.JsxEmit.ReactJSX,
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      verbatimModuleSyntax: true,
      strict: true,
      noEmit: true,
      skipLibCheck: true,
    };
    const program = ts.createProgram(files, options);
    assert.ok(program.getSourceFile(join(dir, "dist/index.d.ts")));
    const diagnostics = ts.getPreEmitDiagnostics(program);
    assert.equal(
      diagnostics.length,
      0,
      ts.formatDiagnostics(diagnostics, {
        getCurrentDirectory: process.cwd,
        getCanonicalFileName: (x) => x,
        getNewLine: () => "\n",
      }),
    );
  } finally {
    rmSync(app, { recursive: true, force: true });
  }
});

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";
import { componentApi } from "./component-api.mjs";
import { storyExample } from "./story-examples.mjs";
import { tokensFromCss } from "./tokens.mjs";

const read = (path) => readFileSync(path, "utf8");
const json = (path) => JSON.parse(read(path));
const { name, version } = json("package.json");
const host = "https://auspices-iris.netlify.app";
const out = "dist/agents";
const skill = read("skills/iris/SKILL.md");
const entries = Object.values(json("node_modules/.iris-stories.json").entries);
const find = (group) =>
  entries.filter((e) => e.type === "story" && e.title.startsWith(group + "/"));
const storyUrl = (e) => host + "/?path=/story/" + e.id;
const stories = [...find("Components"), ...find("Patterns")];
const program = ts.createProgram(
  ["src/index.ts", ...new Set(stories.map((e) => e.importPath))],
  ts.convertCompilerOptionsFromJson(
    json("tsconfig.json").compilerOptions,
    process.cwd(),
  ).options,
);
const checker = program.getTypeChecker();
const { api, types } = componentApi(
  checker,
  program.getSourceFile("src/index.ts"),
);
const tokens = tokensFromCss(read("styles/iris.css"));
const components = {};
const patterns = {};

for (const entry of stories) {
  const { example, components: used } = storyExample(
    checker,
    program.getSourceFile(entry.importPath),
    entry.exportName,
  );
  const story = { group: entry.title, url: storyUrl(entry), example };
  if (entry.title.startsWith("Components/")) {
    const key = entry.exportName === "UseToast" ? "useToast" : entry.exportName;
    if (!api[key] || components[key] || !used.includes(key))
      throw Error("Check component example: " + key);
    components[key] = { ...api[key], ...story };
  } else {
    patterns[entry.id] = { name: entry.name, ...story, components: used };
  }
}
for (const key of Object.keys(api)) {
  if (!components[key]) throw Error("Missing example: " + key);
}

function write(path, value) {
  writeFileSync(join(out, path), value);
}
function manifest(key, items, extra = {}) {
  write(
    key + ".json",
    JSON.stringify({ name, version, ...extra, [key]: items }, null, 2) + "\n",
  );
}
function fields(items) {
  return Object.entries(items)
    .map(([key, field]) => {
      const value =
        field.default === undefined ||
        field.description?.includes("Defaults to ")
          ? ""
          : " Defaults to `" + JSON.stringify(field.default) + "`.";
      return (
        "- `" +
        key +
        (field.required ? "" : "?") +
        ": " +
        field.type +
        "`" +
        value +
        (field.description ? " " + field.description : "")
      );
    })
    .join("\n");
}
const usage =
  "A question mark means optional. Defaults shown are Iris defaults. Standard React attributes are abbreviated. Check the installed declarations for the full native and Radix signatures.";
const typeBlock = ([key, value]) =>
  "```ts\ntype " + key + " = " + value + "\n```";
function reference(key, component, standalone = false) {
  const { module, description, url, props, variants, returns, example } =
    component;
  const signatures = [returns ?? props, ...(variants ?? [])]
    .flatMap(Object.values)
    .map((field) => field.type)
    .join(" ");
  const related = Object.entries(types).filter(([name]) =>
    new RegExp(`\\b${name}\\b`).test(signatures),
  );
  return (
    [
      "## " + key,
      description,
      `[Story](${url}) · ${module === "client" ? "Client module" : "Server and client"} · ${name}@${version}`,
      ...(standalone ? [usage] : []),
      returns ? "### Returns" : "### Props",
      fields(returns ?? props),
      ...(variants ?? []).map(
        (v, i) => "### Option " + (i + 1) + "\n\n" + fields(v),
      ),
      ...(standalone && related.length
        ? ["### Types", ...related.map(typeBlock)]
        : []),
      "### Example",
      "```tsx\n" + example + "\n```",
    ].join("\n\n") + "\n"
  );
}
mkdirSync(join(out, "reference"), { recursive: true });
write("SKILL.md", skill);
manifest("components", components, { usage, types });
manifest("tokens", tokens);
manifest("patterns", patterns);

const title = `# Iris · ${name}@${version}`;
const intro =
  "> React 19 controls with shared outlines. Import @auspices/iris/styles.css once. Use Joined for shared edges and Stack for gaps.";
const index = [
  title,
  "",
  intro,
  "",
  "## Reference",
  "",
  ...Object.entries({
    "SKILL.md": "Design and implementation guide",
    "components.json":
      "Component props, variants, defaults, module boundaries and TSX examples",
    "patterns.json": "Compositions indexed by story ID",
    "tokens.json": "CSS values, selectors, media queries and fallbacks",
    "llms-full.txt": "Complete reference with all examples",
  }).map(([file, label]) => `- [${label}](${host}/${file})`),
  "",
  "## Components and hooks",
  "",
];
const full = [
  title,
  intro,
  skill.slice(skill.indexOf("## ")),
  "## Types",
  ...Object.entries(types).map(typeBlock),
  "## Theme tokens",
  ...Object.entries(tokens).map(([k, t]) =>
    [
      "### " + k,
      t.description,
      ...t.values.map(
        (v) => `- ${v.selector}${v.media ? " at " + v.media : ""} → ${v.value}`,
      ),
      ...(t.fallback ? ["Falls back to `" + t.fallback + "`."] : []),
    ].join("\n\n"),
  ),
  "## Components and hooks",
  usage,
];
for (const [key, c] of Object.entries(components)) {
  write("reference/" + key + ".md", reference(key, c, true));
  index.push(`- [${key}](${host}/reference/${key}.md)`);
  full.push(reference(key, c));
}
for (const group of ["Patterns", "Examples", "Foundations"]) {
  index.push(
    "",
    "## " + group,
    "",
    ...find(group).map(
      (e) => `- [${e.title.split("/").at(-1)} / ${e.name}](${storyUrl(e)})`,
    ),
  );
}
for (const p of Object.values(patterns)) {
  full.push(`## [${p.name}](${p.url})` + "\n\n```tsx\n" + p.example + "\n```");
}
write("llms.txt", index.join("\n") + "\n");
write("llms-full.txt", full.join("\n\n") + "\n");
console.log(
  `Iris reference: ${Object.keys(components).length} exports, ${Object.keys(patterns).length} patterns, ${Object.keys(tokens).length} tokens`,
);

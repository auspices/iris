import ts from "typescript";

// Follow the symbols each story actually references. This keeps shared fixtures
// and nested examples usable without importing a story file or the Iris repo.
export function storyExample(checker, source, exportName) {
  const symbol = checker
    .getExportsOfModule(checker.getSymbolAtLocation(source))
    .find((s) => s.name === exportName);
  const imports = new Map();
  const statements = new Set();
  const components = new Set();
  let client = false;

  function include(statement) {
    if (statements.has(statement)) return;
    statements.add(statement);
    ts.forEachChild(statement, visit);
  }

  function visit(node) {
    if (ts.isJsxAttribute(node) && /^(on[A-Z]|ref$)/.test(node.name.getText()))
      client = true;
    if (ts.isIdentifier(node)) {
      const local = checker.getSymbolAtLocation(node);
      const decl = local?.declarations?.[0];
      if (decl && (ts.isImportSpecifier(decl) || ts.isNamespaceImport(decl))) {
        const clause = ts.isImportSpecifier(decl)
          ? decl.parent.parent
          : decl.parent;
        const path = clause.parent.moduleSpecifier.text;
        if (path.endsWith("/shared")) {
          const target = checker.getAliasedSymbol(local).valueDeclaration;
          include(
            ts.isVariableDeclaration(target) ? target.parent.parent : target,
          );
        } else {
          const module = path.endsWith("/src") ? "@auspices/iris" : path;
          if (module.startsWith("."))
            throw Error("Unbundled story import: " + path);
          if (!imports.has(module)) imports.set(module, new Set());
          imports.get(module).add(decl.getText());
          if (module === "@auspices/iris") {
            if (ts.isNamespaceImport(decl)) {
              if (ts.isPropertyAccessExpression(node.parent))
                components.add(node.parent.name.text);
            } else if (!decl.isTypeOnly) components.add(decl.name.text);
          }
          if (/^use[A-Z]/.test(node.text)) client = true;
        }
      } else if (
        decl &&
        ts.isFunctionDeclaration(decl) &&
        ts.isSourceFile(decl.parent) &&
        decl.getSourceFile() === node.getSourceFile()
      ) {
        include(decl);
      }
    }
    ts.forEachChild(node, visit);
  }

  const root = symbol.valueDeclaration;
  // Some CSF exports, such as Tabs, alias a complete shared example.
  if (ts.isVariableDeclaration(root)) visit(root.initializer);
  else include(root);
  const lines = [];
  if (client) lines.push('"use client";', "");
  for (const [path, names] of imports) {
    const bindings = [...names].sort().join(", ");
    lines.push(
      `import ${bindings.startsWith("*") ? bindings : "{ " + bindings + " }"} from "${path}";`,
    );
  }
  lines.push('import "@auspices/iris/styles.css";', "");
  const example = [
    ...lines,
    ...[...statements].reverse().map((s) => s.getText()),
  ].join("\n");
  return { example, components: [...components].sort() };
}

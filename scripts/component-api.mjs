import ts from "typescript";

const doc = (checker, symbol) =>
  ts.displayPartsToString(symbol.getDocumentationComment(checker));

// Omit ubiquitous React attributes such as onMouseMoveCapture. Preserve
// control-specific native props, Radix props and Iris overrides.
function isCommon(prop) {
  const decl = prop.declarations?.[0];
  return (
    prop.flags & ts.SymbolFlags.Optional &&
    decl &&
    prop.declarations.every((d) => d.getSourceFile().isDeclarationFile) &&
    decl.getSourceFile().fileName.includes("@types/react/") &&
    [
      "AriaAttributes",
      "DOMAttributes",
      "HTMLAttributes",
      "SVGAttributes",
      "Attributes",
      "RefAttributes",
    ].includes(decl.parent.name?.text) &&
    !["children", "onClick", "onChange", "onSubmit", "onSelect"].includes(
      prop.name,
    )
  );
}

function literal(expr) {
  if (ts.isStringLiteral(expr)) return expr.text;
  if (ts.isNumericLiteral(expr)) return Number(expr.text);
  if (expr.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (expr.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (expr.kind === ts.SyntaxKind.NullKeyword) return null;
  if (ts.isArrayLiteralExpression(expr) && !expr.elements.length) return [];
}

function defaultsOf(decl) {
  const defaults = {};
  const param = decl.parameters?.[0]?.name;
  if (!param || !ts.isObjectBindingPattern(param)) return defaults;
  const rest = param.elements.find((binding) => binding.dotDotDotToken);
  // Literal attributes supplied before {...props} are overridable defaults.
  function visit(node) {
    if (ts.isJsxAttributes(node)) {
      const attrs = node.properties;
      const spread = attrs.findIndex(
        (a) =>
          ts.isJsxSpreadAttribute(a) &&
          a.expression.getText() === rest.name.text,
      );
      for (let i = 0; i < spread; i++) {
        const attr = attrs[i];
        if (!ts.isJsxAttribute(attr)) continue;
        const value = attr.initializer;
        const key = attr.name.getText();
        if (!value) defaults[key] = true;
        else if (ts.isJsxExpression(value)) {
          if (value.expression) defaults[key] = literal(value.expression);
        } else defaults[key] = literal(value);
      }
    }
    ts.forEachChild(node, visit);
  }
  if (rest) visit(decl.body);
  for (const binding of param.elements) {
    if (binding.initializer)
      defaults[(binding.propertyName ?? binding.name).text] = literal(
        binding.initializer,
      );
  }
  return defaults;
}

export function componentApi(checker, source) {
  const api = {};
  const types = {};
  for (let symbol of checker.getExportsOfModule(
    checker.getSymbolAtLocation(source),
  )) {
    if (symbol.flags & ts.SymbolFlags.Alias)
      symbol = checker.getAliasedSymbol(symbol);
    const name = symbol.name;
    if (!(symbol.flags & ts.SymbolFlags.Value)) {
      if (!name.endsWith("Props")) {
        const type = checker.getDeclaredTypeOfSymbol(symbol);
        types[name] = checker.typeToString(
          type,
          symbol.declarations[0],
          ts.TypeFormatFlags.NoTruncation |
            ts.TypeFormatFlags.InTypeAlias |
            ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope,
        );
      }
      continue;
    }
    const decl = symbol.valueDeclaration;
    const signature = checker
      .getTypeOfSymbolAtLocation(symbol, decl)
      .getCallSignatures()[0];
    const param = signature.getParameters()[0];
    const input = param
      ? checker.getTypeOfSymbolAtLocation(param, decl)
      : signature.getReturnType();
    const defaults = defaultsOf(decl);
    const description = doc(checker, symbol);
    if (!description) throw Error(`Missing JSDoc for ${name}`);

    function properties(type) {
      const result = {};
      for (const prop of type.getProperties()) {
        if (isCommon(prop)) continue;
        const field = checker.getTypeOfSymbolAtLocation(prop, decl);
        const required = !(prop.flags & ts.SymbolFlags.Optional);
        let display = checker.typeToString(
          field,
          decl,
          ts.TypeFormatFlags.NoTruncation |
            ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope,
        );
        if (!required) display = display.replace(/ \| undefined$/, "");
        const values = field.isUnion()
          ? field.types.filter((t) => !(t.flags & ts.TypeFlags.Undefined))
          : [];
        if (
          values.length &&
          values.every(
            (t) => t.isStringLiteral() || t.flags & ts.TypeFlags.BooleanLiteral,
          )
        )
          display = values
            .map((t) => checker.typeToString(t))
            .join(" | ")
            .replace(/false \| true|true \| false/, "boolean");
        const local = prop.declarations?.find(
          (d) => !d.getSourceFile().isDeclarationFile,
        );
        result[prop.name] = {
          type: display,
          required,
          default: defaults[prop.name],
          description: local
            ? doc(checker, prop) ||
              ts.getJSDocCommentsAndTags(local)[0]?.comment
            : undefined,
        };
      }
      return result;
    }

    // Keep mutually exclusive combinations intact, e.g. link vs button pagination.
    const cases = (input.isUnion() ? input.types : [input]).map(properties);
    const props = { ...cases[0] };
    const keys = new Set(cases.flatMap(Object.keys));
    for (const key of keys) {
      if (
        cases.some((c) => JSON.stringify(c[key]) !== JSON.stringify(props[key]))
      )
        delete props[key];
    }
    const variants = cases.map((c) =>
      Object.fromEntries(Object.entries(c).filter(([key]) => !(key in props))),
    );
    const first = decl.getSourceFile().statements[0];
    const client =
      ts.isExpressionStatement(first) &&
      ts.isStringLiteral(first.expression) &&
      first.expression.text === "use client";
    api[name] = {
      description,
      module: client ? "client" : "universal",
      ...(param
        ? { props, variants: cases.length > 1 ? variants : undefined }
        : { returns: props }),
    };
  }
  return { api, types };
}

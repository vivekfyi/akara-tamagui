import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");
const COMPONENTS_DIR = path.join(SRC_DIR, "components");
const NATIVE_ENTRY = path.join(SRC_DIR, "native.tsx");
const INDEX_ENTRY = path.join(SRC_DIR, "index.tsx");
const AUG_TEST = path.join(ROOT, "tests", "types", "augmentation.test-d.ts");

const NATIVE_ONLY_SPECIFIER =
  /^(react-native(\/|$)|expo($|-|\/)|@react-native|@gorhom\/)/;

function collectFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(full));
    } else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) {
      results.push(full);
    }
  }
  return results.sort();
}

function parseFile(filePath) {
  const text = fs.readFileSync(filePath, "utf8");
  const sf = ts.createSourceFile(
    filePath,
    text,
    ts.ScriptTarget.Latest,
    true,
    filePath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  return { text, sf };
}

function rel(filePath) {
  return path.relative(ROOT, filePath).split(path.sep).join("/");
}

function lineOf(sf, pos) {
  return sf.getLineAndCharacterOfPosition(pos).line + 1;
}

function hasModifier(node, kind) {
  return Boolean(node.modifiers?.some((m) => m.kind === kind));
}

function getPropertyName(nameNode) {
  if (
    ts.isIdentifier(nameNode) ||
    ts.isStringLiteral(nameNode) ||
    ts.isNumericLiteral(nameNode)
  ) {
    return nameNode.text;
  }
  return null;
}

function hasUnstyledTrue(configObj) {
  for (const prop of configObj.properties) {
    if (!ts.isPropertyAssignment(prop)) continue;
    const key = getPropertyName(prop.name);
    if (key === "unstyled" && prop.initializer.kind === ts.SyntaxKind.TrueKeyword) {
      return true;
    }
    if (key === "defaultVariants" && ts.isObjectLiteralExpression(prop.initializer)) {
      for (const dv of prop.initializer.properties) {
        if (
          ts.isPropertyAssignment(dv) &&
          getPropertyName(dv.name) === "unstyled" &&
          dv.initializer.kind === ts.SyntaxKind.TrueKeyword
        ) {
          return true;
        }
      }
    }
  }
  return false;
}

function getExportedRuntimeNamesFromFile(sf) {
  const names = [];
  for (const stmt of sf.statements) {
    if (ts.isFunctionDeclaration(stmt) && hasModifier(stmt, ts.SyntaxKind.ExportKeyword)) {
      if (stmt.name) names.push(stmt.name.text);
    } else if (ts.isClassDeclaration(stmt) && hasModifier(stmt, ts.SyntaxKind.ExportKeyword)) {
      if (stmt.name) names.push(stmt.name.text);
    } else if (ts.isVariableStatement(stmt) && hasModifier(stmt, ts.SyntaxKind.ExportKeyword)) {
      for (const decl of stmt.declarationList.declarations) {
        if (ts.isIdentifier(decl.name)) names.push(decl.name.text);
      }
    } else if (ts.isExportDeclaration(stmt) && !stmt.isTypeOnly && stmt.exportClause && ts.isNamedExports(stmt.exportClause)) {
      for (const el of stmt.exportClause.elements) {
        if (!el.isTypeOnly) names.push(el.name.text);
      }
    }
  }
  return names;
}

function getReexportedComponentNames(indexSf) {
  const names = new Set();
  for (const stmt of indexSf.statements) {
    if (!ts.isExportDeclaration(stmt) || stmt.isTypeOnly) continue;
    if (!stmt.moduleSpecifier || !ts.isStringLiteral(stmt.moduleSpecifier)) continue;
    if (!stmt.moduleSpecifier.text.startsWith("./components/")) continue;
    if (!stmt.exportClause || !ts.isNamedExports(stmt.exportClause)) continue;
    for (const el of stmt.exportClause.elements) {
      if (!el.isTypeOnly) names.add(el.name.text);
    }
  }
  return names;
}

function getImportedNamesInFile(sf) {
  const names = new Set();
  for (const stmt of sf.statements) {
    if (!ts.isImportDeclaration(stmt) || stmt.isTypeOnly) continue;
    const clause = stmt.importClause;
    if (!clause || clause.isTypeOnly) continue;
    if (clause.namedBindings && ts.isNamedImports(clause.namedBindings)) {
      for (const el of clause.namedBindings.elements) {
        if (!el.isTypeOnly) names.add(el.name.text);
      }
    }
  }
  return names;
}

const errors = [];
const checks = [];

function record(rule, fn) {
  const before = errors.length;
  fn();
  const failed = errors.length - before;
  checks.push({ rule, ok: failed === 0, errors: failed });
}

const srcFiles = collectFiles(SRC_DIR);
const parsed = new Map(srcFiles.map((f) => [f, parseFile(f)]));

// 1. Bundle purity: no react-native / expo imports outside src/native.tsx
record("bundle-purity", () => {
  for (const [filePath, { sf }] of parsed) {
    if (filePath === NATIVE_ENTRY) continue;
    const visit = (node) => {
      let spec = null;
      if (
        (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
        node.moduleSpecifier &&
        ts.isStringLiteral(node.moduleSpecifier)
      ) {
        spec = node.moduleSpecifier.text;
      } else if (
        ts.isCallExpression(node) &&
        ts.isIdentifier(node.expression) &&
        node.expression.text === "require" &&
        node.arguments.length === 1 &&
        ts.isStringLiteral(node.arguments[0])
      ) {
        spec = node.arguments[0].text;
      }
      if (spec && NATIVE_ONLY_SPECIFIER.test(spec)) {
        errors.push(
          `[bundle-purity] ${rel(filePath)}:${lineOf(sf, node.getStart(sf))} imports native-only module "${spec}" (only src/native.tsx may import react-native/expo).`,
        );
      }
      ts.forEachChild(node, visit);
    };
    visit(sf);
  }
});

// 2. Native adapter purity: src/native.tsx only imports react, react-native, or ./components/*
record("native-adapter-purity", () => {
  const { sf } = parsed.get(NATIVE_ENTRY);
  for (const stmt of sf.statements) {
    if (!ts.isImportDeclaration(stmt) || !ts.isStringLiteral(stmt.moduleSpecifier)) {
      continue;
    }
    const spec = stmt.moduleSpecifier.text;
    const allowed =
      spec === "react" ||
      spec === "react-native" ||
      spec.startsWith("./components/");
    if (!allowed) {
      errors.push(
        `[native-adapter-purity] src/native.tsx:${lineOf(sf, stmt.getStart(sf))} imports disallowed module "${spec}".`,
      );
    }
  }
});

// 3. No color="inherit" / backgroundColor="inherit" (breaks React Native)
record("no-color-inherit", () => {
  const colorProps = new Set(["color", "backgroundColor", "borderColor"]);
  for (const [filePath, { sf }] of parsed) {
    const visit = (node) => {
      if (
        ts.isJsxAttribute(node) &&
        colorProps.has(node.name.getText(sf)) &&
        node.initializer &&
        ts.isStringLiteral(node.initializer) &&
        node.initializer.text === "inherit"
      ) {
        errors.push(
          `[no-color-inherit] ${rel(filePath)}:${lineOf(sf, node.getStart(sf))} uses ${node.name.getText(sf)}="inherit" (invalid on React Native).`,
        );
      }
      if (
        ts.isPropertyAssignment(node) &&
        colorProps.has(getPropertyName(node.name) ?? "") &&
        ts.isStringLiteral(node.initializer) &&
        node.initializer.text === "inherit"
      ) {
        errors.push(
          `[no-color-inherit] ${rel(filePath)}:${lineOf(sf, node.getStart(sf))} uses ${getPropertyName(node.name)}: "inherit" (invalid on React Native).`,
        );
      }
      ts.forEachChild(node, visit);
    };
    visit(sf);
  }
});

// 4. Strict typing ratchet: no NEW explicit `any` in src/ beyond scripts/invariants-baseline.json
record("no-new-explicit-any", () => {
  const baselinePath = path.join(ROOT, "scripts", "invariants-baseline.json");
  const baseline = fs.existsSync(baselinePath)
    ? JSON.parse(fs.readFileSync(baselinePath, "utf8")).explicitAny ?? {}
    : {};

  for (const [filePath, { sf }] of parsed) {
    const fileRel = rel(filePath);
    const hits = [];
    const visit = (node) => {
      if (node.kind === ts.SyntaxKind.AnyKeyword) {
        hits.push(lineOf(sf, node.getStart(sf)));
      }
      ts.forEachChild(node, visit);
    };
    visit(sf);

    const allowed = baseline[fileRel] ?? 0;
    if (hits.length > allowed) {
      errors.push(
        `[no-new-explicit-any] ${fileRel} has ${hits.length} explicit \`any\` usage(s) (baseline allows ${allowed}) at line(s): ${hits.join(", ")}. Use concrete types or \`unknown\`.`,
      );
    }
  }
});

// 5. No unchecked TS suppressions in src/
record("no-ts-suppression", () => {
  const tsIgnore = /@ts-(?:ignore|nocheck)\b/;
  const tsExpectError = /@ts-expect-error(?:\s+(.*))?/;
  for (const [filePath, { text }] of parsed) {
    const lines = text.split(/\r?\n/);
    lines.forEach((line, idx) => {
      if (tsIgnore.test(line)) {
        errors.push(
          `[no-ts-suppression] ${rel(filePath)}:${idx + 1} uses @ts-ignore or @ts-nocheck. Fix the type or use @ts-expect-error with a reason.`,
        );
      }
      const match = line.match(tsExpectError);
      if (match && !match[1]?.trim()) {
        errors.push(
          `[no-ts-suppression] ${rel(filePath)}:${idx + 1} uses bare @ts-expect-error without an explanation comment.`,
        );
      }
    });
  }
});

// 6. No console.log/debug/info or debugger statements in src/
record("no-debug-artifacts", () => {
  const bannedMethods = new Set(["log", "debug", "info"]);
  for (const [filePath, { sf }] of parsed) {
    const visit = (node) => {
      if (ts.isDebuggerStatement(node)) {
        errors.push(
          `[no-debug-artifacts] ${rel(filePath)}:${lineOf(sf, node.getStart(sf))} contains a \`debugger\` statement.`,
        );
      }
      if (
        ts.isCallExpression(node) &&
        ts.isPropertyAccessExpression(node.expression) &&
        ts.isIdentifier(node.expression.expression) &&
        node.expression.expression.text === "console" &&
        bannedMethods.has(node.expression.name.text)
      ) {
        errors.push(
          `[no-debug-artifacts] ${rel(filePath)}:${lineOf(sf, node.getStart(sf))} calls console.${node.expression.name.text}().`,
        );
      }
      ts.forEachChild(node, visit);
    };
    visit(sf);
  }
});

// 7. styled(TamaguiInput | TamaguiTextArea, ...) must set unstyled: true (prevents size="$true" 16px collapse)
record("tamagui-input-unstyled", () => {
  const guardedBases = new Set(["TamaguiInput", "TamaguiTextArea"]);
  for (const [filePath, { sf }] of parsed) {
    const visit = (node) => {
      if (
        ts.isCallExpression(node) &&
        ts.isIdentifier(node.expression) &&
        node.expression.text === "styled" &&
        node.arguments.length >= 2 &&
        ts.isIdentifier(node.arguments[0]) &&
        guardedBases.has(node.arguments[0].text) &&
        ts.isObjectLiteralExpression(node.arguments[1])
      ) {
        if (!hasUnstyledTrue(node.arguments[1])) {
          errors.push(
            `[tamagui-input-unstyled] ${rel(filePath)}:${lineOf(sf, node.getStart(sf))} calls styled(${node.arguments[0].text}, ...) without \`unstyled: true\`.`,
          );
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(sf);
  }
});

// 8. Export parity: every runtime export from src/components/*.tsx must be re-exported by src/index.tsx
const indexSf = parsed.get(INDEX_ENTRY).sf;
const indexComponentExports = getReexportedComponentNames(indexSf);
record("export-parity", () => {
  for (const filePath of collectFiles(COMPONENTS_DIR)) {
    const { sf } = parsed.get(filePath);
    for (const exportName of getExportedRuntimeNamesFromFile(sf)) {
      if (!indexComponentExports.has(exportName)) {
        errors.push(
          `[export-parity] ${rel(filePath)} exports "${exportName}", which is missing from src/index.tsx.`,
        );
      }
    }
  }
});

// 9. Augmentation test parity: every runtime export from components & native.tsx is covered in augmentation.test-d.ts
record("augmentation-parity", () => {
  const { sf: augSf } = parseFile(AUG_TEST);
  const tested = getImportedNamesInFile(augSf);
  for (const name of indexComponentExports) {
    if (!tested.has(name)) {
      errors.push(
        `[augmentation-parity] "${name}" exported from src/index.tsx is missing from tests/types/augmentation.test-d.ts.`,
      );
    }
  }
  const nativeSf = parsed.get(NATIVE_ENTRY).sf;
  for (const name of getExportedRuntimeNamesFromFile(nativeSf)) {
    if (!tested.has(name)) {
      errors.push(
        `[augmentation-parity] "${name}" exported from src/native.tsx is missing from tests/types/augmentation.test-d.ts.`,
      );
    }
  }
});

// 10. Package exports integrity
record("package-exports", () => {
  const pkgPath = path.join(ROOT, "package.json");
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  if (pkg.sideEffects !== false) {
    errors.push(`[package-exports] package.json must keep "sideEffects": false for tree-shaking.`);
  }
  for (const [subpath, target] of Object.entries(pkg.exports ?? {})) {
    const paths = typeof target === "string" ? [target] : Object.values(target);
    for (const targetPath of paths) {
      const abs = path.join(ROOT, targetPath);
      if (!fs.existsSync(abs)) {
        errors.push(
          `[package-exports] package.json exports["${subpath}"] points to missing file "${targetPath}".`,
        );
      }
    }
  }
});

if (errors.length > 0) {
  console.error("Invariant check failed:");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `Invariant check passed: ${checks.length} rules verified across ${srcFiles.length} source files, 0 violations.`,
);

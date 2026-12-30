import fs from "node:fs";
import path from "node:path";
import * as helpers from "@tamagui/helpers";
import ts from "typescript";
import { shorthands } from "../dist/config.js";

// Tamagui skips any `variants` key that exists in validStyles / style props
// (getSplitStyles: isVariant = !isValidStyleKeyInit && variants && keyInit in variants).
// Colliding names like `scale` silently drop the variant on web and crash Fabric on Android.
const stylePropSets = {
  validStyles: helpers.validStyles,
  stylePropsAll: helpers.stylePropsAll,
  stylePropsText: helpers.stylePropsText,
  stylePropsTextOnly: helpers.stylePropsTextOnly,
  stylePropsTransform: helpers.stylePropsTransform,
  stylePropsView: helpers.stylePropsView,
  webOnlyStylePropsText: helpers.webOnlyStylePropsText,
  webOnlyStylePropsView: helpers.webOnlyStylePropsView,
  shorthands,
};

const forbiddenKeys = new Map();
for (const [setName, record] of Object.entries(stylePropSets)) {
  if (!record || typeof record !== "object") continue;
  for (const key of Object.keys(record)) {
    const existing = forbiddenKeys.get(key) ?? [];
    existing.push(setName);
    forbiddenKeys.set(key, existing);
  }
}

function collectSourceFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectSourceFiles(full));
    } else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) {
      results.push(full);
    }
  }
  return results;
}

function getPropertyName(nameNode) {
  if (ts.isIdentifier(nameNode) || ts.isStringLiteral(nameNode) || ts.isNumericLiteral(nameNode)) {
    return nameNode.text;
  }
  return null;
}

const collisions = [];
let checkedVariants = 0;

for (const filePath of collectSourceFiles("src")) {
  const sourceText = fs.readFileSync(filePath, "utf8");
  const sourceFile = ts.createSourceFile(
    filePath,
    sourceText,
    ts.ScriptTarget.Latest,
    true,
    filePath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );

  function visit(node) {
    if (
      ts.isCallExpression(node) &&
      ts.isIdentifier(node.expression) &&
      node.expression.text === "styled" &&
      node.arguments.length >= 2 &&
      ts.isObjectLiteralExpression(node.arguments[1])
    ) {
      const configObj = node.arguments[1];
      for (const prop of configObj.properties) {
        if (
          ts.isPropertyAssignment(prop) &&
          getPropertyName(prop.name) === "variants"
        ) {
          const init = ts.isAsExpression(prop.initializer)
            ? prop.initializer.expression
            : prop.initializer;
          if (!ts.isObjectLiteralExpression(init)) continue;
          for (const variantProp of init.properties) {
            if (!ts.isPropertyAssignment(variantProp)) continue;
            const key = getPropertyName(variantProp.name);
            if (!key) continue;
            checkedVariants += 1;
            const hits = forbiddenKeys.get(key);
            if (hits) {
              const { line } = sourceFile.getLineAndCharacterOfPosition(
                variantProp.getStart(sourceFile),
              );
              collisions.push({
                filePath,
                line: line + 1,
                key,
                hits,
              });
            }
          }
        }
      }
    }
    ts.forEachChild(node, visit);
  }

  visit(sourceFile);
}

if (collisions.length > 0) {
  console.error("Variant name collisions with Tamagui style props detected:");
  for (const c of collisions) {
    console.error(
      `  - ${c.filePath}:${c.line} variant "${c.key}" collides with ${c.hits.join(", ")}`,
    );
  }
  process.exit(1);
}

console.log(
  `Variant collision check passed: ${checkedVariants} styled() variants checked, 0 collisions.`,
);

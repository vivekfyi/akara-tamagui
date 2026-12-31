import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { brandPresets, fonts, media, shorthands, themes, tokens } from "../dist/config.js";

const ROOT = process.cwd();
const CHECK_ONLY = process.argv.includes("--check");
const MANIFEST_PATH = path.join(ROOT, "akara.manifest.json");
const LLMS_PATH = path.join(ROOT, "llms.txt");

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

function getJsDocSummary(node, sf) {
  const docs = node.jsDoc;
  if (!docs || docs.length === 0) return "";
  const comment = docs[docs.length - 1].comment;
  const raw =
    typeof comment === "string"
      ? comment
      : Array.isArray(comment)
        ? comment.map((part) => part.text ?? "").join("")
        : "";
  return raw.replace(/\s+/g, " ").trim();
}

function hasModifier(node, kind) {
  return Boolean(node.modifiers?.some((m) => m.kind === kind));
}

function extractEntrypointExports(filePath) {
  const { sf } = parseFile(filePath);
  const runtimeExports = [];
  const typeExports = [];

  for (const stmt of sf.statements) {
    if (ts.isExportDeclaration(stmt) && stmt.exportClause && ts.isNamedExports(stmt.exportClause)) {
      for (const el of stmt.exportClause.elements) {
        if (stmt.isTypeOnly || el.isTypeOnly) {
          typeExports.push(el.name.text);
        } else {
          runtimeExports.push(el.name.text);
        }
      }
    } else if (ts.isFunctionDeclaration(stmt) && hasModifier(stmt, ts.SyntaxKind.ExportKeyword) && stmt.name) {
      runtimeExports.push(stmt.name.text);
    } else if (ts.isVariableStatement(stmt) && hasModifier(stmt, ts.SyntaxKind.ExportKeyword)) {
      for (const decl of stmt.declarationList.declarations) {
        if (ts.isIdentifier(decl.name)) runtimeExports.push(decl.name.text);
      }
    } else if ((ts.isTypeAliasDeclaration(stmt) || ts.isInterfaceDeclaration(stmt)) && hasModifier(stmt, ts.SyntaxKind.ExportKeyword)) {
      typeExports.push(stmt.name.text);
    }
  }

  return {
    runtimeExports: [...new Set(runtimeExports)].sort(),
    typeExports: [...new Set(typeExports)].sort(),
  };
}

function extractLiteralValue(node) {
  if (ts.isStringLiteral(node)) return node.text;
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
  return undefined;
}

function extractComponentInfo(filePath) {
  const { sf } = parseFile(filePath);
  const baseName = path.basename(filePath, path.extname(filePath));
  const relSource = path.relative(ROOT, filePath).split(path.sep).join("/");

  const exports = [];
  const typeExports = [];
  const variants = {};
  const defaultVariants = {};
  const props = [];
  const unionTypes = {};
  let description = "";

  for (const stmt of sf.statements) {
    if (ts.isFunctionDeclaration(stmt) && hasModifier(stmt, ts.SyntaxKind.ExportKeyword) && stmt.name) {
      exports.push(stmt.name.text);
      if (!description) description = getJsDocSummary(stmt, sf);
    } else if (ts.isVariableStatement(stmt) && hasModifier(stmt, ts.SyntaxKind.ExportKeyword)) {
      for (const decl of stmt.declarationList.declarations) {
        if (ts.isIdentifier(decl.name)) exports.push(decl.name.text);
      }
      if (!description) description = getJsDocSummary(stmt, sf);
    } else if (ts.isInterfaceDeclaration(stmt) && hasModifier(stmt, ts.SyntaxKind.ExportKeyword)) {
      typeExports.push(stmt.name.text);
      if (stmt.name.text.endsWith("Props")) {
        for (const member of stmt.members) {
          if (!ts.isPropertySignature(member)) continue;
          const propName = getPropertyName(member.name);
          if (!propName) continue;
          const entry = {
            name: propName,
            type: member.type ? member.type.getText(sf).replace(/\s+/g, " ").trim() : "unknown",
            optional: Boolean(member.questionToken),
          };
          const propDoc = getJsDocSummary(member, sf);
          if (propDoc) entry.description = propDoc;
          props.push(entry);
        }
      }
    } else if (ts.isTypeAliasDeclaration(stmt) && hasModifier(stmt, ts.SyntaxKind.ExportKeyword)) {
      typeExports.push(stmt.name.text);
      if (ts.isUnionTypeNode(stmt.type)) {
        const literals = [];
        for (const member of stmt.type.types) {
          if (ts.isLiteralTypeNode(member) && ts.isStringLiteral(member.literal)) {
            literals.push(member.literal.text);
          }
        }
        if (literals.length > 0 && literals.length === stmt.type.types.length) {
          unionTypes[stmt.name.text] = literals;
        }
      }
    }
  }

  // Extract styled() variants and defaultVariants
  const visit = (node) => {
    if (
      ts.isCallExpression(node) &&
      ts.isIdentifier(node.expression) &&
      node.expression.text === "styled" &&
      node.arguments.length >= 2 &&
      ts.isObjectLiteralExpression(node.arguments[1])
    ) {
      const configObj = node.arguments[1];
      for (const prop of configObj.properties) {
        if (!ts.isPropertyAssignment(prop)) continue;
        const key = getPropertyName(prop.name);
        if (key === "variants") {
          const init = ts.isAsExpression(prop.initializer)
            ? prop.initializer.expression
            : prop.initializer;
          if (!ts.isObjectLiteralExpression(init)) continue;
          for (const vp of init.properties) {
            if (!ts.isPropertyAssignment(vp)) continue;
            const vName = getPropertyName(vp.name);
            if (!vName || !ts.isObjectLiteralExpression(vp.initializer)) continue;
            const optionKeys = [];
            for (const opt of vp.initializer.properties) {
              if (!ts.isPropertyAssignment(opt)) continue;
              const oKey = getPropertyName(opt.name);
              if (oKey) optionKeys.push(oKey);
            }
            if (optionKeys.length > 0) {
              const existing = new Set(variants[vName] ?? []);
              for (const k of optionKeys) existing.add(k);
              variants[vName] = [...existing].sort();
            }
          }
        } else if (key === "defaultVariants" && ts.isObjectLiteralExpression(prop.initializer)) {
          for (const dv of prop.initializer.properties) {
            if (!ts.isPropertyAssignment(dv)) continue;
            const dName = getPropertyName(dv.name);
            const dVal = extractLiteralValue(dv.initializer);
            if (dName && dVal !== undefined && !(dName in defaultVariants)) {
              defaultVariants[dName] = dVal;
            }
          }
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);

  const sortedVariants = Object.fromEntries(
    Object.keys(variants).sort().map((k) => [k, variants[k]]),
  );
  const sortedDefaults = Object.fromEntries(
    Object.keys(defaultVariants).sort().map((k) => [k, defaultVariants[k]]),
  );
  const sortedUnions = Object.fromEntries(
    Object.keys(unionTypes).sort().map((k) => [k, unionTypes[k]]),
  );

  // Deduplicate props by name (compound components may export multiple *Props interfaces)
  const seenProps = new Map();
  for (const p of props) {
    if (!seenProps.has(p.name)) seenProps.set(p.name, p);
  }
  const sortedProps = [...seenProps.values()].sort((a, b) => a.name.localeCompare(b.name));

  return {
    name: baseName,
    source: relSource,
    entrypoint: "akara-tamagui",
    ...(description ? { description } : {}),
    exports: [...new Set(exports)].sort(),
    typeExports: [...new Set(typeExports)].sort(),
    variants: sortedVariants,
    defaultVariants: sortedDefaults,
    props: sortedProps,
    ...(Object.keys(sortedUnions).length > 0 ? { unionTypes: sortedUnions } : {}),
  };
}

function extractNativeAdapters() {
  const nativePath = path.join(ROOT, "src", "native.tsx");
  const { sf } = parseFile(nativePath);
  const adapters = [];
  for (const stmt of sf.statements) {
    if (ts.isFunctionDeclaration(stmt) && hasModifier(stmt, ts.SyntaxKind.ExportKeyword) && stmt.name) {
      const description = getJsDocSummary(stmt, sf);
      adapters.push({
        name: stmt.name.text,
        source: "src/native.tsx",
        entrypoint: "akara-tamagui/native",
        ...(description ? { description } : {}),
      });
    }
  }
  return adapters.sort((a, b) => a.name.localeCompare(b.name));
}

function summarizeTokenGroup(group) {
  return Object.fromEntries(
    Object.keys(group)
      .sort()
      .map((k) => [k, group[k]?.val ?? group[k]]),
  );
}

function listPlaybooks() {
  const dir = path.join(ROOT, ".agents", "playbooks");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((f) => `.agents/playbooks/${f}`);
}

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const componentFiles = fs
  .readdirSync(path.join(ROOT, "src", "components"))
  .filter((f) => f.endsWith(".tsx"))
  .sort()
  .map((f) => path.join(ROOT, "src", "components", f));

const components = componentFiles.map(extractComponentInfo);
const nativeAdapters = extractNativeAdapters();

const indexExp = extractEntrypointExports(path.join(ROOT, "src", "index.tsx"));
const configExp = extractEntrypointExports(path.join(ROOT, "src", "config.ts"));
const nativeExp = extractEntrypointExports(path.join(ROOT, "src", "native.tsx"));

const manifest = {
  schemaVersion: "1.0.0",
  package: pkg.name,
  version: pkg.version,
  description: pkg.description,
  license: pkg.license,
  repository: "https://github.com/vivekfyi/akara-tamagui",
  entrypoints: {
    "akara-tamagui": {
      exports: pkg.exports["."],
      runtimeExports: indexExp.runtimeExports,
      typeExports: indexExp.typeExports,
    },
    "akara-tamagui/config": {
      exports: pkg.exports["./config"],
      runtimeExports: configExp.runtimeExports,
      typeExports: configExp.typeExports,
    },
    "akara-tamagui/native": {
      exports: pkg.exports["./native"],
      runtimeExports: nativeExp.runtimeExports,
      typeExports: nativeExp.typeExports,
    },
  },
  components,
  nativeAdapters,
  designSystem: {
    brandPresets: Object.keys(brandPresets).sort(),
    themes: Object.keys(themes).sort(),
    tokens: {
      size: summarizeTokenGroup(tokens.size),
      space: summarizeTokenGroup(tokens.space),
      radius: summarizeTokenGroup(tokens.radius),
      zIndex: summarizeTokenGroup(tokens.zIndex),
      color: summarizeTokenGroup(tokens.color),
    },
    media,
    shorthands,
    fonts: Object.keys(fonts).sort(),
  },
  verification: {
    primaryCommand: "npm run verify",
    jsonCommand: "npm run verify -- --json",
    fastCommand: "npm run verify -- --fast",
    generateCatalogCommand: "npm run generate:catalog",
    prContractCommand: "npm run check:pr",
    checks: [
      "typecheck",
      "check:types-aug",
      "build",
      "test",
      "check:contrast",
      "check:themes",
      "check:variants",
      "check:invariants",
      "check:catalog",
      "check:release",
    ],
  },
  invariants: [
    {
      id: "concrete-theme-colors",
      rule: "All theme entries must be concrete hex/rgba strings (no $token refs); Tamagui native resolves only 1 level.",
      enforcedBy: "scripts/check-themes.mjs",
    },
    {
      id: "wcag-aa-contrast",
      rule: "All light, dark, and brand-preset color pairs must meet WCAG AA (>= 4.5:1).",
      enforcedBy: "scripts/check-contrast.mjs",
    },
    {
      id: "no-variant-collisions",
      rule: "No styled() variant key may collide with @tamagui/helpers style props or config shorthands (use controlSize / paddingPreset).",
      enforcedBy: "scripts/check-variants.mjs",
    },
    {
      id: "bundle-purity",
      rule: "Only src/native.tsx may import react-native or expo packages so web/Next.js bundles stay clean.",
      enforcedBy: "scripts/check-invariants.mjs",
    },
    {
      id: "no-color-inherit",
      rule: "Never use color/backgroundColor/borderColor=\"inherit\" (invalid on React Native).",
      enforcedBy: "scripts/check-invariants.mjs",
    },
    {
      id: "strict-types-and-exports",
      rule: "No new explicit any beyond scripts/invariants-baseline.json, no @ts-ignore/@ts-nocheck, full src/index.tsx export parity, and full tests/types/augmentation.test-d.ts coverage.",
      enforcedBy: "scripts/check-invariants.mjs",
    },
    {
      id: "tamagui-input-unstyled",
      rule: "styled(TamaguiInput | TamaguiTextArea) must set unstyled: true to prevent size=\"$true\" 16px collapse.",
      enforcedBy: "scripts/check-invariants.mjs",
    },
    {
      id: "catalog-freshness",
      rule: "akara.manifest.json and llms.txt must stay generated in sync with src/ and dist/config.js.",
      enforcedBy: "scripts/generate-catalog.mjs --check",
    },
    {
      id: "release-consistency",
      rule: "package.json version must match package-lock.json and have a CHANGELOG.md heading.",
      enforcedBy: "scripts/check-release.mjs",
    },
  ],
  playbooks: listPlaybooks(),
};

function renderLlmsTxt(m) {
  const lines = [
    `# ${m.package} (v${m.version})`,
    "",
    `> ${m.description}`,
    "",
    "This repository is AI-native: agents are the sole contributors. Read `AGENTS.md` before modifying code, and run `npm run verify -- --json` before opening a PR.",
    "",
    "## Entrypoints",
    "",
    "- `akara-tamagui` — Core components, layout primitives, `TamaguiProvider`, `Theme`, `useTheme`, and config helpers.",
    "- `akara-tamagui/config` — Tokens, concrete themes, `brandPresets`, `createAkaraConfig`, `createAkaraThemes`, `fonts`, `media`, `shorthands`, `tamaguiConfig` (zero component/native deps).",
    "- `akara-tamagui/native` — Opt-in React Native adapters (`NativeDialog`, `NativeAlertDialog`, `NativeSheet`, `NativeSelect`, `NativeContextMenu`, `NativeSkeleton`).",
    "- `akara-tamagui/manifest.json` — Machine-readable JSON catalog of components, variants, props, tokens, themes, and invariants.",
    "",
    "## Theming & Brand Presets",
    "",
    `- Brand presets: ${m.designSystem.brandPresets.map((b) => `\`${b}\``).join(", ")}`,
    `- Built-in themes: ${m.designSystem.themes.map((t) => `\`${t}\``).join(", ")}`,
    `- Fonts: ${m.designSystem.fonts.map((f) => `\`${f}\``).join(", ")}`,
    "- All theme entries are concrete hex/rgba strings (no `$token` references) and pass WCAG AA (>= 4.5:1).",
    "",
    "## Components",
    "",
  ];

  for (const c of m.components) {
    const variantSummary = Object.entries(c.variants)
      .map(([k, vals]) => `${k}: ${vals.join("|")}`)
      .join("; ");
    const exp = c.exports.join(", ");
    lines.push(
      `- **${exp}** (\`${c.source}\`)${variantSummary ? ` — variants: ${variantSummary}` : ""}`,
    );
  }

  lines.push("", "## Native Adapters (`akara-tamagui/native`)", "");
  for (const a of m.nativeAdapters) {
    lines.push(`- **${a.name}**${a.description ? ` — ${a.description}` : ""}`);
  }

  lines.push("", "## Hard Invariants", "");
  for (const inv of m.invariants) {
    lines.push(`- **${inv.id}**: ${inv.rule} (\`${inv.enforcedBy}\`)`);
  }

  lines.push(
    "",
    "## Agent Contributor Quick Start",
    "",
    "- Contract: `AGENTS.md` (canonical), `CLAUDE.md` (pointer), `.github/copilot-instructions.md` (pointer)",
    "- Machine catalog: `akara.manifest.json` (schema: `scripts/schemas/akara.manifest.schema.json`)",
    `- Regenerate catalog: \`${m.verification.generateCatalogCommand}\``,
    `- Verify all checks (human): \`${m.verification.primaryCommand}\``,
    `- Verify all checks (JSON): \`${m.verification.jsonCommand}\``,
    "",
    "## Playbooks",
    "",
  );
  for (const p of m.playbooks) {
    lines.push(`- \`${p}\``);
  }

  lines.push("");
  return lines.join("\n");
}

const nextManifest = `${JSON.stringify(manifest, null, 2)}\n`;
const nextLlms = renderLlmsTxt(manifest);

if (CHECK_ONLY) {
  const stale = [];
  if (!fs.existsSync(MANIFEST_PATH) || fs.readFileSync(MANIFEST_PATH, "utf8") !== nextManifest) {
    stale.push("akara.manifest.json");
  }
  if (!fs.existsSync(LLMS_PATH) || fs.readFileSync(LLMS_PATH, "utf8") !== nextLlms) {
    stale.push("llms.txt");
  }
  if (stale.length > 0) {
    console.error(
      `Catalog check failed: stale or missing generated file(s): ${stale.join(", ")}. Run: npm run generate:catalog`,
    );
    process.exit(1);
  }
  console.log(
    `Catalog check passed: ${components.length} components, ${nativeAdapters.length} native adapters, akara.manifest.json & llms.txt are fresh.`,
  );
} else {
  fs.writeFileSync(MANIFEST_PATH, nextManifest, "utf8");
  fs.writeFileSync(LLMS_PATH, nextLlms, "utf8");
  console.log(
    `Generated akara.manifest.json and llms.txt (${components.length} components, ${nativeAdapters.length} native adapters, ${manifest.designSystem.brandPresets.length} brand presets).`,
  );
}

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import ts from "typescript";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = path => readFileSync(resolve(root, path), "utf8");
const pkg = JSON.parse(read("package.json"));
const budgets = JSON.parse(read("scripts/budgets.json"));

// Count each reachable published module once per entry point. No external
// peers, minification or bundler-specific dead-code elimination.
function importSize(entry) {
  const modules = new Map();
  function visit(file) {
    if (modules.has(file)) return;
    const code = read(file).replaceAll("\r\n", "\n");
    modules.set(file, code);
    for (const { fileName } of ts.preProcessFile(code).importedFiles) {
      if (fileName.startsWith(".")) visit(resolve(dirname(file), fileName));
    }
  }
  visit(resolve(root, entry));
  const graph = [...modules.values()].join("\n");
  return { bytes: Buffer.byteLength(graph), gzip: gzipSync(graph, { level: 9 }).length };
}

function publicApi() {
  const files = Object.values(budgets.entries).map(({ path }) => resolve(root, pkg.exports[path].types));
  const program = ts.createProgram([...files, resolve(root, "scripts/fixtures/public-api.tsx")], {
    strict: true, noEmit: true, skipLibCheck: true, types: [],
    target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.Preserve,
    moduleResolution: ts.ModuleResolutionKind.Bundler, jsx: ts.JsxEmit.ReactJSX,
  });
  const diagnostics = ts.getPreEmitDiagnostics(program);
  if (diagnostics.length) {
    throw new Error(ts.formatDiagnostics(diagnostics, {
      getCanonicalFileName: name => name, getCurrentDirectory: () => root, getNewLine: () => "\n",
    }));
  }
  const checker = program.getTypeChecker();
  return files.map(file => {
    const symbol = checker.getSymbolAtLocation(program.getSourceFile(file));
    return checker.getExportsOfModule(symbol).map(s => s.name).sort();
  });
}

async function renderTimes() {
  process.env.NODE_ENV = "production";
  const { createElement: h } = await import("react");
  const { renderToStaticMarkup } = await import("react-dom/server");
  const { TamaguiProvider, tamaguiConfig, Button, Input, Text } = await import("akara-tamagui");
  const fixtures = {
    signIn: () => h(TamaguiProvider, { config: tamaguiConfig },
      h(Input, { placeholder: "Email" }), h(Button, null, "Continue")),
    list: () => h(TamaguiProvider, { config: tamaguiConfig },
      ...Array.from({ length: 20 }, (_, n) => h(Text, { key: n }, "Row " + n))),
  };
  const times = {};
  for (const [name, fixture] of Object.entries(fixtures)) {
    const render = () => renderToStaticMarkup(fixture());
    const output = render();
    assert.ok(name === "list" ? output.includes("Row 19") :
      output.includes("Email") && output.includes("Continue"), name + " failed to render");
    for (let i = 0; i < 12; i++) render();
    const samples = Array.from({ length: 11 }, () => {
      const start = performance.now();
      for (let i = 0; i < 8; i++) render();
      return (performance.now() - start) / 8;
    });
    times[name] = samples.sort((a, b) => a - b)[5];
  }
  return times;
}

function violations(metrics) {
  const errors = [];
  for (const [name, entry] of Object.entries(budgets.entries)) {
    const actual = metrics.entries[name];
    for (const key of ["bytes", "gzip"]) {
      if (!(actual[key] <= entry.limit[key])) {
        errors.push(name + "." + key + " " + actual[key] + " exceeds " + entry.limit[key]);
      }
    }
    for (const symbol of entry.exports) {
      if (!actual.exports.includes(symbol)) errors.push(name + " missing export " + symbol);
    }
  }
  for (const [name, limit] of Object.entries(budgets.maxMedianMs)) {
    if (!(metrics.ms[name] <= limit)) errors.push(name + " median exceeds " + limit + " ms");
  }
  return errors;
}

const ms = await renderTimes();
const entries = {};
const exportsByEntry = publicApi();
for (const [index, [name, spec]] of Object.entries(budgets.entries).entries()) {
  entries[name] = { ...importSize(pkg.exports[spec.path].import), exports: exportsByEntry[index] };
}
const metrics = { entries, ms };
for (const [name, { bytes, gzip, exports }] of Object.entries(entries)) {
  console.log(name + ": " + bytes + " raw bytes, " + gzip + " gzip bytes, " + exports.length + " exports");
}
for (const [name, time] of Object.entries(ms)) {
  console.log(name + " SSR median: " + time.toFixed(3) + " ms");
}
const errors = violations(metrics);
if (errors.length) throw new Error(errors.join("\n"));

if (process.argv.includes("--self-test")) {
  const changed = structuredClone(metrics);
  changed.entries.web.bytes = budgets.entries.web.limit.bytes + 1;
  changed.entries.native.exports = changed.entries.native.exports.filter(name => name !== "NativeDialog");
  changed.ms.signIn = budgets.maxMedianMs.signIn + 1;
  const issues = violations(changed);
  assert.equal(issues.length, 3);
  for (const reason of ["web.bytes", "native missing export NativeDialog", "signIn median"]) {
    assert.ok(issues.some(issue => issue.startsWith(reason)), reason);
  }
  console.log("Detected simulated regressions: " + issues.join(", "));
}
console.log("Import sizes, public declarations and SSR timings passed.");

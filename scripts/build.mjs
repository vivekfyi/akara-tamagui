import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const distDir = resolve("dist");
rmSync(distDir, { recursive: true, force: true });

execFileSync(
  process.execPath,
  [resolve("node_modules/typescript/bin/tsc"), "-p", "tsconfig.build.json"],
  { stdio: "inherit" },
);

function walkJsFiles(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    if (statSync(fullPath).isDirectory()) {
      files.push(...walkJsFiles(fullPath));
    } else if (entry.endsWith(".js")) {
      files.push(fullPath);
    }
  }
  return files;
}

// Append .js to relative ESM specifiers so dist/ runs cleanly in Node and strict ESM resolvers
// while keeping src/ extensionless for Expo / Metro compatibility.
const relativeSpecifierPattern =
  /(from\s+["'])(\.\.?\/[^"']+?)(["'])/g;

for (const file of walkJsFiles(distDir)) {
  const source = readFileSync(file, "utf8");
  const updated = source.replace(
    relativeSpecifierPattern,
    (match, prefix, specifier, suffix) => {
      if (/\.(?:mjs|cjs|js|json)$/.test(specifier)) {
        return match;
      }
      return `${prefix}${specifier}.js${suffix}`;
    },
  );
  if (updated !== source) {
    writeFileSync(file, updated, "utf8");
  }
}

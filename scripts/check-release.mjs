import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const args = process.argv.slice(2);
const baseIdx = args.indexOf("--base");
const baseRef = baseIdx >= 0 ? args[baseIdx + 1] : null;

const SEMVER_RE = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

function parseCore(version) {
  const [core] = version.split("-");
  const [major, minor, patch] = core.split(".").map(Number);
  return { major, minor, patch };
}

function isGreaterSemver(next, prev) {
  const a = parseCore(next);
  const b = parseCore(prev);
  if (a.major !== b.major) return a.major > b.major;
  if (a.minor !== b.minor) return a.minor > b.minor;
  if (a.patch !== b.patch) return a.patch > b.patch;
  return next !== prev;
}

const errors = [];
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const lock = JSON.parse(fs.readFileSync(path.join(ROOT, "package-lock.json"), "utf8"));
const changelog = fs.readFileSync(path.join(ROOT, "CHANGELOG.md"), "utf8");

if (!SEMVER_RE.test(pkg.version)) {
  errors.push(`package.json version "${pkg.version}" is not valid semver.`);
}

if (lock.version !== pkg.version) {
  errors.push(
    `package-lock.json version (${lock.version}) does not match package.json (${pkg.version}). Run: npm install --package-lock-only`,
  );
}

if (lock.packages?.[""]?.version !== pkg.version) {
  errors.push(
    `package-lock.json packages[""].version (${lock.packages?.[""]?.version}) does not match package.json (${pkg.version}). Run: npm install --package-lock-only`,
  );
}

const headingRe = new RegExp(
  `^## \\[${pkg.version.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\]`,
  "m",
);
if (!headingRe.test(changelog)) {
  errors.push(`CHANGELOG.md is missing a heading for current version "## [${pkg.version}]".`);
}

if (baseRef) {
  try {
    const basePkgRaw = execFileSync("git", ["show", `${baseRef}:package.json`], {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
    const basePkg = JSON.parse(basePkgRaw);
    if (pkg.version !== basePkg.version) {
      if (!isGreaterSemver(pkg.version, basePkg.version)) {
        errors.push(
          `Version changed from ${basePkg.version} to ${pkg.version}, which is not a forward semver bump.`,
        );
      }
      const baseChangelog = execFileSync("git", ["show", `${baseRef}:CHANGELOG.md`], {
        cwd: ROOT,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
      });
      if (baseChangelog === changelog) {
        errors.push(
          `Version bumped (${basePkg.version} -> ${pkg.version}) without updating CHANGELOG.md.`,
        );
      }
    }
  } catch (err) {
    errors.push(`Unable to compare release metadata against git ref "${baseRef}": ${err.message}`);
  }
}

if (errors.length > 0) {
  console.error("Release metadata check failed:");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `Release check passed: v${pkg.version} matches package-lock.json and CHANGELOG.md${baseRef ? ` (compared to ${baseRef})` : ""}.`,
);

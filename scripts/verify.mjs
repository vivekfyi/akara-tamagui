import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);
const jsonMode = args.includes("--json");
const fastMode = args.includes("--fast");
const baseIdx = args.indexOf("--base");
const baseRef = baseIdx >= 0 ? args[baseIdx + 1] : null;

const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";

const steps = [
  { name: "typecheck", command: [npmCmd, "run", "typecheck"], fast: true },
  { name: "check:types-aug", command: [npmCmd, "run", "check:types-aug"], fast: true },
  { name: "build", command: [process.execPath, "scripts/build.mjs"], fast: true },
  { name: "check:budgets", command: [process.execPath, "scripts/check-budgets.mjs", "--self-test"], fast: false },
  { name: "test", command: [npmCmd, "test"], fast: false },
  { name: "check:contrast", command: [process.execPath, "scripts/check-contrast.mjs"], fast: true },
  { name: "check:themes", command: [process.execPath, "scripts/check-themes.mjs"], fast: true },
  { name: "check:variants", command: [process.execPath, "scripts/check-variants.mjs"], fast: true },
  { name: "check:invariants", command: [process.execPath, "scripts/check-invariants.mjs"], fast: true },
  { name: "check:catalog", command: [process.execPath, "scripts/generate-catalog.mjs", "--check"], fast: true },
  {
    name: "check:release",
    command: [
      process.execPath,
      "scripts/check-release.mjs",
      ...(baseRef ? ["--base", baseRef] : []),
    ],
    fast: true,
  },
];

const selected = fastMode ? steps.filter((s) => s.fast) : steps;
const results = [];
let overallOk = true;
const startedAt = Date.now();

function truncate(text, max = 4000) {
  if (text.length <= max) return text;
  return `${text.slice(0, max)}\n... [truncated ${text.length - max} chars]`;
}

for (const step of selected) {
  const stepStart = Date.now();
  const res = spawnSync(step.command[0], step.command.slice(1), {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  const durationMs = Date.now() - stepStart;
  const ok = res.status === 0;
  const combined = `${res.stdout ?? ""}${res.stderr ?? ""}`.trim();
  const lines = combined.split(/\r?\n/).filter(Boolean);
  const summary = ok
    ? (lines[lines.length - 1] ?? "passed")
    : (lines[0] ?? `exited with code ${res.status ?? 1}`);

  results.push({
    name: step.name,
    status: ok ? "passed" : "failed",
    exitCode: res.status ?? 1,
    durationMs,
    command: step.command.join(" "),
    summary,
    ...(ok ? {} : { output: truncate(combined) }),
  });

  if (!jsonMode) {
    const tag = ok ? "PASS" : "FAIL";
    console.log(`[${tag}] ${step.name.padEnd(18)} ${String(durationMs).padStart(5)}ms  ${summary}`);
    if (!ok && combined) {
      console.error(truncate(combined));
    }
  }

  if (!ok) {
    overallOk = false;
  }
}

const totalDurationMs = Date.now() - startedAt;

if (jsonMode) {
  console.log(
    JSON.stringify(
      {
        status: overallOk ? "passed" : "failed",
        mode: fastMode ? "fast" : "full",
        totalDurationMs,
        failedChecks: results.filter((r) => r.status === "failed").map((r) => r.name),
        checks: results,
      },
      null,
      2,
    ),
  );
} else {
  const passedCount = results.filter((r) => r.status === "passed").length;
  console.log(
    `\nVerify ${overallOk ? "passed" : "failed"}: ${passedCount}/${results.length} checks passed in ${totalDurationMs}ms.`,
  );
}

process.exit(overallOk ? 0 : 1);

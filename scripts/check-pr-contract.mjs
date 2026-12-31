import fs from "node:fs";

const args = process.argv.slice(2);

function readArg(flag) {
  const idx = args.indexOf(flag);
  return idx >= 0 ? args[idx + 1] : undefined;
}

const titleArg = readArg("--title");
const bodyArg = readArg("--body");
const bodyFile = readArg("--file");

let title = titleArg ?? process.env.PR_TITLE ?? "";
let body = bodyArg ?? process.env.PR_BODY ?? "";

if (bodyFile) {
  body = fs.readFileSync(bodyFile, "utf8");
}

if ((!title || !body) && process.env.GITHUB_EVENT_PATH && fs.existsSync(process.env.GITHUB_EVENT_PATH)) {
  const event = JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
  if (!title && event.pull_request?.title) title = event.pull_request.title;
  if (!body && event.pull_request?.body) body = event.pull_request.body;
}

const CONVENTIONAL_TITLE =
  /^(feat|fix|refactor|docs|chore|release|test|ci|perf)(\([a-z0-9-]+\))?!?: .{5,}/;

const REQUIRED_SECTIONS = [
  "Summary",
  "Change Type",
  "Verification",
  "Breaking Change",
  "Release Impact",
];

const VALID_CHANGE_TYPES = new Set([
  "feat",
  "fix",
  "refactor",
  "docs",
  "chore",
  "release",
  "test",
  "ci",
  "perf",
]);

function extractSection(markdown, heading) {
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`^##\\s+${escaped}\\s*$`, "im");
  const match = re.exec(markdown);
  if (!match) return null;
  const start = match.index + match[0].length;
  const rest = markdown.slice(start);
  const nextHeading = /^##\s+/m.exec(rest);
  const content = nextHeading ? rest.slice(0, nextHeading.index) : rest;
  // Strip HTML comments (template hints)
  return content.replace(/<!--[\s\S]*?-->/g, "").trim();
}

const errors = [];

if (!title.trim()) {
  errors.push("Missing PR title.");
} else if (!CONVENTIONAL_TITLE.test(title.trim())) {
  errors.push(
    `PR title "${title.trim()}" must follow Conventional Commits (e.g. "feat(button): add subtle tone" or "fix!: rename colliding variant").`,
  );
}

if (!body.trim()) {
  errors.push("PR body is empty. Use .github/PULL_REQUEST_TEMPLATE.md.");
} else {
  const sections = new Map();
  for (const heading of REQUIRED_SECTIONS) {
    const content = extractSection(body, heading);
    if (content === null) {
      errors.push(`Missing required section "## ${heading}".`);
    } else if (!content) {
      errors.push(`Section "## ${heading}" must not be empty.`);
    } else {
      sections.set(heading, content);
    }
  }

  const changeType = sections.get("Change Type")?.toLowerCase().replace(/^[-`*\s]+|[`\s]+$/g, "").split(/\s+/)[0];
  if (changeType && !VALID_CHANGE_TYPES.has(changeType)) {
    errors.push(
      `Invalid Change Type "${changeType}". Expected one of: ${[...VALID_CHANGE_TYPES].join(", ")}.`,
    );
  }

  const verification = sections.get("Verification") ?? "";
  if (verification && !/verify|npm run verify/i.test(verification)) {
    errors.push(
      `Section "## Verification" must record the result of running \`npm run verify\`.`,
    );
  }

  const breaking = sections.get("Breaking Change") ?? "";
  if (breaking && !/^(yes|no)\b/i.test(breaking.replace(/^[-*\s`]+/, ""))) {
    errors.push(
      `Section "## Breaking Change" must start with "no" or "yes" (with migration notes if "yes").`,
    );
  } else if (/^yes\b/i.test(breaking.replace(/^[-*\s`]+/, "")) && breaking.split(/\s+/).length < 5) {
    errors.push(
      `Section "## Breaking Change" says "yes" but lacks migration notes.`,
    );
  }
}

if (errors.length > 0) {
  console.error("PR contract validation failed:");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(`PR contract validation passed for "${title.trim()}".`);

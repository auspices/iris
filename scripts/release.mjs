import { execFileSync } from "node:child_process";
import { appendFileSync, readFileSync } from "node:fs";

const labels = ["semver:major", "semver:minor", "semver:patch", "semver:none"];

export function releaseLabel(pr) {
  const found = pr.labels
    .map(({ name }) => name)
    .filter((name) => name.startsWith("semver:"));
  if (found.length !== 1 || !labels.includes(found[0])) {
    throw new Error(
      `PR #${pr.number} needs exactly one label from ${labels.join(", ")}.`,
    );
  }
  return found[0];
}

export function mergedPR(pulls, sha) {
  const matches = pulls.filter(
    (pr) =>
      pr.merged_at && pr.base.ref === "main" && pr.merge_commit_sha === sha,
  );
  if (matches.length !== 1)
    throw new Error("Expected one merged PR for this main commit.");
  return matches[0];
}

export function nextVersion(label, tag, registry) {
  const latest = registry["dist-tags"].latest;
  if (
    !/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(latest) ||
    tag !== "v" + latest ||
    !Array.isArray(registry.versions) ||
    !registry.versions.includes(latest)
  ) {
    throw new Error(
      `Check release history before publishing. Git has ${tag}, npm latest is ${latest}.`,
    );
  }
  const [major, minor, patch] = latest.split(".").map(Number);
  const version = {
    "semver:major": `${major + 1}.0.0`,
    "semver:minor": `${major}.${minor + 1}.0`,
    "semver:patch": `${major}.${minor}.${patch + 1}`,
  }[label];
  if (!version || registry.versions.includes(version)) {
    throw new Error(`Cannot publish ${version} for ${label}.`);
  }
  return version;
}

function execute(command, ...args) {
  return execFileSync(command, args, { encoding: "utf8" }).trim();
}

export function checkRelease(env, run) {
  const {
    GITHUB_EVENT_NAME,
    GITHUB_EVENT_PATH,
    GITHUB_REPOSITORY,
    GITHUB_SHA,
  } = env;
  const api = (path) =>
    JSON.parse(run("gh", "api", `repos/${GITHUB_REPOSITORY}/${path}`));
  if (GITHUB_EVENT_NAME === "pull_request") {
    // Read current labels even when someone reruns an older check.
    const { number } = JSON.parse(readFileSync(GITHUB_EVENT_PATH, "utf8"));
    console.log(releaseLabel(api(`pulls/${number}`)));
    return;
  }

  if (GITHUB_EVENT_NAME !== "push")
    throw new Error("Expected a push or pull request.");
  const pr = mergedPR(api(`commits/${GITHUB_SHA}/pulls`), GITHUB_SHA);
  const label = releaseLabel(pr);
  console.log(`PR #${pr.number} has ${label}`);
  if (label === "semver:none") return;

  // A rerun must never allocate a second version for the same commit.
  const tag = run(
    "git",
    "describe",
    "--first-parent",
    "--tags",
    "--abbrev=0",
    "--match",
    "v[0-9]*",
  );
  if (run("git", "rev-list", "-1", tag) === GITHUB_SHA) {
    console.log(`Already released as ${tag}`);
    return;
  }
  const registry = JSON.parse(
    run(
      "npm",
      "view",
      "@auspices/iris",
      "versions",
      "dist-tags",
      "--json",
      "--prefer-online",
    ),
  );
  const version = nextVersion(label, tag, registry);
  if (run("git", "tag", "--list", "v" + version))
    throw new Error(`Tag v${version} already exists.`);
  console.log(`Preparing @auspices/iris@${version}`);
  return version;
}

if (import.meta.main) {
  const pkg = JSON.parse(
    readFileSync(new URL("../package.json", import.meta.url), "utf8"),
  );
  if (pkg.name !== "@auspices/iris" || pkg.version !== "0.0.0") {
    throw new Error(
      "Keep @auspices/iris at 0.0.0 in source. Choose the bump with a PR label.",
    );
  }
  const version = checkRelease(process.env, execute);
  if (version)
    appendFileSync(process.env.GITHUB_OUTPUT, `version=${version}\n`);
}

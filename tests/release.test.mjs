import { test } from "node:test";
import assert from "node:assert/strict";
import {
  checkRelease,
  mergedPR,
  nextVersion,
  releaseLabel,
} from "../scripts/release.mjs";

const pr = {
  number: 7,
  base: { ref: "main" },
  merged_at: "2026-12-30T23:00:00Z",
  merge_commit_sha: "abc",
  labels: [{ name: "semver:minor" }],
};

function registry(latest) {
  return { "dist-tags": { latest }, versions: [latest] };
}

test("exactly one supported release label is required", () => {
  const label = (...names) =>
    releaseLabel({ ...pr, labels: names.map((name) => ({ name })) });
  assert.equal(label("bug", "semver:patch"), "semver:patch");
  assert.equal(label("semver:none"), "semver:none");
  for (const names of [
    [],
    ["bug"],
    ["semver:fix"],
    ["semver:minor", "semver:major"],
    ["semver:patch", "semver:none"],
  ]) {
    assert.throws(() => label(...names), /exactly one/);
  }
});

test("only the PR that merged this commit into main can release", () => {
  const others = [
    { ...pr, merged_at: null },
    { ...pr, base: { ref: "other" } },
    { ...pr, merge_commit_sha: "def" },
  ];
  assert.equal(mergedPR([...others, pr], "abc"), pr);
  assert.throws(() => mergedPR(others, "abc"));
  assert.throws(() => mergedPR([pr, pr], "abc"));
});

test("consecutive releases increment the current stable version and reset lower components", () => {
  const bump = (label, latest) =>
    nextVersion(label, "v" + latest, registry(latest));
  assert.equal(bump("semver:patch", "0.1.9"), "0.1.10");
  assert.equal(bump("semver:minor", "0.1.10"), "0.2.0");
  assert.equal(bump("semver:major", "0.2.3"), "1.0.0");
});

test("reject partial releases, stale reruns, prereleases and reserved versions", () => {
  const bump = (tag, npm) => nextVersion("semver:patch", tag, npm);
  assert.throws(() => bump("v0.1.4", registry("0.1.5")));
  assert.throws(() => bump("v0.1.5", registry("0.1.4")));
  assert.throws(() => bump("v0.1.4-beta", registry("0.1.4-beta")));
  assert.throws(() =>
    bump("v0.1.4", { ...registry("0.1.4"), versions: ["0.1.4", "0.1.5"] }),
  );
});

test("a skipped or already tagged merge never requests another version", () => {
  const env = {
    GITHUB_EVENT_NAME: "push",
    GITHUB_REPOSITORY: "auspices/iris",
    GITHUB_SHA: "abc",
  };
  function plan(overrides) {
    const responses = {
      "gh api": JSON.stringify([pr]),
      "git describe": "v0.1.4",
      "git rev-list": "previous",
      "git tag": "",
      "npm view": JSON.stringify(registry("0.1.4")),
      ...overrides,
    };
    return checkRelease(env, (cmd, arg) => responses[cmd + " " + arg]);
  }
  assert.equal(plan({}), "0.2.0");
  assert.equal(plan({ "git rev-list": "abc" }), undefined);
  const skip = { ...pr, labels: [{ name: "semver:none" }] };
  assert.equal(plan({ "gh api": JSON.stringify([skip]) }), undefined);
  assert.throws(() => plan({ "git tag": "v0.2.0" }), /already exists/);
  assert.throws(() => plan({ "npm view": "" }));
});

# Publishing @auspices/iris

Choose exactly one label on every PR to `main`. Use the largest change in the PR. Leave the version at `0.0.0` in source and both lockfiles.

| Label | When to use it | From 1.2.3 |
| --- | --- | --- |
| `semver:patch` | Backward-compatible fix | 1.2.4 |
| `semver:minor` | Backward-compatible feature or deprecation | 1.3.0 |
| `semver:major` | Breaking change | 2.0.0 |
| `semver:none` | Docs, tests or maintenance that need no package release | No release |

The [Release label check](.github/workflows/semver.yml) runs on PR updates and label changes. The `main` ruleset requires this check from GitHub Actions. Missing, conflicting and unknown `semver:` labels fail the check. Other labels are fine.

## After merge

[Verify and publish Iris](.github/workflows/publish.yml) processes pushes to `main` in order. Keep the label on the merged PR. The workflow looks up the PR by merge commit and checks its label again. It refuses to publish a direct push without a matching merged PR.

1. For a release, the latest stable tag on the first-parent history must match npm’s `latest`. Actions applies the requested bump in its checkout before building, testing and packing Iris. The repository needs no version commits.
2. After verification and an npm dry run, trusted publishing sends the verified tarball to npm. The release job tags the merged commit and creates GitHub release notes.
3. PRs and `semver:none` merges run verification and pack Iris. They skip the npm publish dry run because the checkout still uses `0.0.0`. Rerunning a tagged commit cannot allocate another version.

## Recovery

Check the [workflow run](https://github.com/auspices/iris/actions/workflows/publish.yml), `npm view @auspices/iris version` and the [release tags](https://github.com/auspices/iris/tags). Resolve a failed release before merging another package change.

- If verification failed, fix the cause and retain the highest bump needed for all unreleased changes.
- If npm already has the intended version, do not publish it again. If only the GitHub release failed, rerun that failed job for the original commit. The workflow stops on conflicting versions or tags.

## First release

[npm requires an existing package](https://docs.npmjs.com/cli/commands/npm-trust/) before a maintainer can configure a trusted publisher. Publish the first version once from an account with permission to create public packages under `@auspices`. Use Node 24, npm 11.15 or newer and an account with two-factor authentication.

1. Start from a clean checkout of the reviewed commit on GitHub. Check the package name, version, public access and files in the dry run.

   ```sh
   npm version 0.1.0 --no-git-tag-version --ignore-scripts
   npm ci
   npx playwright install chromium
   npm run verify
   npm pack
   npm publish --dry-run --access public ./auspices-iris-0.1.0.tgz
   ```

2. When ready to make the package public, sign in and publish that exact tarball.

   ```sh
   npm login --registry=https://registry.npmjs.org/
   npm whoami
   npm publish --access public ./auspices-iris-0.1.0.tgz
   ```

3. Authorize [trusted publishing](https://docs.npmjs.com/trusted-publishers/) for the workflow. Run these commands from the package directory.

   ```sh
   npm trust github @auspices/iris --repository auspices/iris --file publish.yml --allow-publish
   npm trust list @auspices/iris
   ```

   Alternatively, use the package settings on npm. Choose GitHub Actions, owner `auspices`, repository `iris`, filename `publish.yml`, no environment and direct publishing enabled. No npm token is needed in GitHub.

4. Record the commit as tag `v0.1.0`. Skip the GitHub release for this manually published version to avoid publishing it twice.

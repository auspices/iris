# Publishing @auspices/iris

[Verify and publish Iris](.github/workflows/publish.yml) checks pull requests and publishes new stable versions automatically after they land on `main` in `auspices/iris`. You choose the version in the PR. No manual tag or GitHub release is needed.

## Shipping a change

1. From the repository root, run `npm version patch --no-git-tag-version` and `npm --prefix examples/next install . --package-lock-only --ignore-scripts`. The dot points to the local Iris package. Commit `package.json` and both lockfiles. Choose a minor or major version when appropriate. Leave the version unchanged to skip a release if it is already on npm.
2. Merge the PR after checks pass. The workflow verifies the commit on `main`, packs Iris and runs an npm dry run. Each push to `main` enters the same queue, including direct pushes.
3. For an unpublished stable version above npm's `latest`, the publish job sends the verified tarball to npm using trusted publishing. After npm succeeds, a separate job creates a matching `vX.Y.Z` tag and GitHub release with generated notes at the verified commit.

Pull requests, forks, prereleases and already published versions never publish. An unavailable registry, a conflicting tag or an unpublished version below `latest` fails the run.

## Recovery

Check the [workflow run](https://github.com/auspices/iris/actions/workflows/publish.yml) and `npm view @auspices/iris version`. If a network error interrupted publishing, check the exact version on npm before retrying. Published versions are immutable. If npm succeeded and only GitHub release creation failed, rerun the failed release job so it uses the original commit.

## First release

[npm requires an existing package](https://docs.npmjs.com/cli/commands/npm-trust/) before a maintainer can configure a trusted publisher. Publish the first version once from an account with permission to create public packages under `@auspices`. Use Node 24, npm 11.15 or newer and an account with two-factor authentication.

1. Start from a clean checkout of the reviewed commit on GitHub. Check the package name, version, public access and files in the dry run.

   ```sh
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

# Publishing @auspices/iris

[Verify and publish Iris](.github/workflows/publish.yml) checks pull requests, pushes to `main` and published GitHub releases. Only a published, non-prerelease GitHub release in `auspices/iris` can run the npm publish job. Creating a tag alone does not publish.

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

## Subsequent versions

1. Update the package version in a pull request. For example, run `npm version patch --no-git-tag-version` and commit the manifest and lockfile changes.
2. After checks pass and the change lands on `main`, [create a GitHub release](https://github.com/auspices/iris/releases/new) at that commit. Use a tag matching the manifest exactly, such as `v0.1.1`.
3. Publish the GitHub release. The verification job checks the tag, types, browser behavior, Next.js example and Storybook build, then packs the library and runs an npm dry run. A separate job publishes that tarball using GitHub OIDC.
4. Check the [workflow run](https://github.com/auspices/iris/actions/workflows/publish.yml) and `npm view @auspices/iris version`. If publishing fails, check whether the version reached npm before retrying. Published versions are immutable.

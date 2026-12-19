# InkUI maintenance agent

**InkUI maintainer** is an hourly Codex automation attached to the maintainer chat. Codex selects work, writes code and follows releases. GitHub Actions runs CI and publishes through npm trusted publishing. Vercel deploys the documentation.

## Your controls

Open **Scheduled** on the device that owns the automation and select **InkUI maintainer** to inspect, pause, edit or resume it. Change the schedule there. The daily target is four to five distinct new components published through the npm installer per Asia/Kolkata calendar day. Repairs and verification can continue every hour. You can ask for an immediate check in the chat.

Keep the configured checkout and GitHub access available. If you move the checkout, update the path in the automation. Manage npm publishing permissions through the existing trusted publisher. Pausing the schedule stops future checks. GitHub and Vercel manage workflows already in progress.

## What happens each hour

1. Fetch main and read the [tracker](PROJECT_TRACKER.md). Inspect open PRs, the latest Actions runs, Vercel and the public npm version. Match results to commit SHAs.
2. Resume open work first. Repair a broken release before starting another feature. Check the tracker and open or merged PRs to avoid duplicate work.
3. When healthy, look for an unmet terminal workflow in issues, the roadmap and comparable tools. Record who needs it, a concrete interaction and an acceptance check. Check existing components first. A run with no suitable work can finish without a commit.
4. For example, a streaming message list should let someone read an older message while new tokens arrive. TaskList and CommandPalette already shipped with installer 0.7.0.

## Daily release count

Record each component name, npm version, publication day and clean-install result in the tracker. Related components can ship in one installer release. Count each component once, after verifying its public install. Include work already in flight when planning the remaining slots. Once five components are accounted for, continue checks and repairs. If fewer than four ship, record the blocker and the next action.

## How a component reaches users

| Stage | What the agent verifies |
| --- | --- |
| Implementation | Work from current main on a feature branch. Add the typed API, package exports, terminal demo and tests. Exercise empty data, focus, keyboard controls, resizing and cleanup where applicable. |
| Integration | Update the installer registry, playground, MDX reference, navigation, README and catalog counts. Include an installer Changeset. The existing distribution model copies component source through the public CLI. |
| Local validation | Install the frozen lockfile, build, run tests, install into an empty consumer project and run the copied example. Preserve unrelated local edits. |
| Feature PR | Push the branch, inspect CI and the Vercel preview for its latest commit, then merge when checks pass. Watch the resulting main commit. |
| Release PR | Review the Changesets package names, versions and release notes. Check the actual diff before approving eligible workflow requests. Merge after CI and preview pass. |
| Production | Check CI and Publish on the release commit, the GitHub release, public npm version and tarball, production component page and changelog. Record links and remaining work in the tracker. |

Typical local checks from the repository root are:

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm test
```

For a public release, use an empty directory. Substitute the released version and component name, inspect the copied files and run the documented example.

```sh
npm view @inkui-cli/inkui dist-tags.latest
npx --yes @inkui-cli/inkui@VERSION add COMPONENT
```

## How failures are handled

| Symptom | Response |
| --- | --- |
| CI test or build fails | Read the failing step and assertion. Reproduce with CI's Node version and forced colors. Fix the cause, test locally, push and follow the replacement commit. |
| Network or runner error | Inspect the error and retry with increasing delays. Preserve the run links and avoid duplicate releases. |
| Release PR needs approval | Review the author, repository and diff. Approve when authorized or identify the exact owner action and run URL. |
| Publish succeeds but npm serves the old version | Recheck the public registry and retry the pinned clean install. Check the existing version before attempting publication again. |
| Vercel fails | Inspect the deployment for that commit, repair the failure and verify the live page after deployment. |
| Access is blocked | Record the failing service, step and required human action. Resume the same PR or release after access returns. |
| Historical run is red | Link the failure to the fixing commit and passing run. GitHub retains earlier outcomes. |

## Following progress

Use the [project tracker](PROJECT_TRACKER.md) for priorities and handoffs, [open PRs](https://github.com/kamlesh723/InkUI/pulls) for work under review and [Actions](https://github.com/kamlesh723/InkUI/actions) for individual run logs. Verify shipped versions against [GitHub releases](https://github.com/kamlesh723/InkUI/releases), [npm](https://www.npmjs.com/package/@inkui-cli/inkui) and the [production changelog](https://inkui-lib.vercel.app/changelog).

## Preview coverage for every batch

Register a working demo in apps/docs/components/ui/ComponentPreview.tsx or TerminalExamples.tsx. Include the matching ComponentPreview in each MDX page before installation and usage, add the slug to the gallery metadata and link the component name to its preview from README.md. Compare the sample with actual Ink output and exercise controls. Run the docs production build including check-previews.mjs. After deployment verify the gallery and the data-preview attribute on every new public page. Fix missing demos before release.

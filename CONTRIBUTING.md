# Contributing to XAVERTISE ERP

Thank you for your interest in contributing. XAVERTISE ERP is a
community-driven open-source project, and contributions of all kinds are
welcome: bug reports, feature suggestions, documentation improvements, and —
once development begins — code.

## Ways to contribute

- **Report a bug** using the bug-report issue template.
- **Suggest a feature** using the feature-request issue template.
- **Improve documentation** via a pull request.
- **Contribute code** via a pull request once the application codebase exists.

> Current status: the project is in the pre-development / planning stage and
> this repository contains documentation and configuration only. Please do
> not submit application code, database schemas, or placeholder features
> unless a maintainer has explicitly asked for them in an issue.

## Contribution workflow (owner approval)

All changes to this repository go through pull requests with owner approval:

1. **Fork** this repository to your own GitHub account.
2. **Create a topic branch** in your fork (for example
   `docs/fix-readme-typo` or `feature/inventory-search`). Do not work
   directly on your fork's `main` branch.
3. **Make your change.** Keep it focused: one logical change per pull
   request.
4. **Open a pull request** against the `main` branch of
   `XAVERTISE/xavertise-erp`, and fill in the pull request template.
5. **CI must pass.** Required automated checks run on every pull request and
   must be green before a change can be merged.
6. **Owner review and approval.** The project owner (or an explicitly
   authorized maintainer) reviews every pull request. A pull request is
   merged only after owner approval.
7. **Merge.** Only the owner or explicitly authorized maintainers can merge
   into `main`.

### Branch protection rules

- Contributors **cannot push directly** to the protected `main` branch.
- Pull requests **require owner approval** before merging.
- Required CI checks must pass.
- Force pushes to `main` are disabled.
- Deleting the `main` branch is disabled.

Community contributors are not given administrator or write access. Forks and
pull requests are the way to contribute — this keeps the official codebase
reviewed and secure while remaining fully open to participation.

## Before you start

- Search existing issues and pull requests to avoid duplicates.
- For a large change, open an issue first to discuss the approach before
  investing significant effort.
- Be respectful: this project follows the
  [Code of Conduct](CODE_OF_CONDUCT.md).

## Code and documentation style

- Follow `.editorconfig` (UTF-8, LF line endings, 2-space indentation,
  final newline, trimmed trailing whitespace).
- Write clear, plain-language documentation. Prefer short sections and
  concrete examples over jargon.
- When application code is introduced, project-specific linting/formatting
  configuration will be added to the repository and documented here; until
  then, match the style of the surrounding files.
- Commit messages: use a short, imperative summary line (for example
  `docs: clarify contribution workflow`), with more detail in the body when
  needed.

## Developer Certificate of Origin (optional sign-off)

Signing off your commits with `git commit -s` (adding a
`Signed-off-by: Your Name <your@email>` line) is welcome and appreciated as
a statement that you have the right to submit your contribution under the
project licence, but it is **not required** at this stage.

## Licensing of contributions

XAVERTISE ERP is licensed under the GNU Affero General Public License v3.0
only (AGPL-3.0-only). By submitting a contribution, you agree that it will be
licensed under the same licence. See [LICENSE](LICENSE).

## Security issues

Do not open public issues for security vulnerabilities. Follow the process
in [SECURITY.md](SECURITY.md) instead.

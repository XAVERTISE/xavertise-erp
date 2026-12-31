# Governance

This document describes how XAVERTISE ERP is governed: who makes decisions,
who can merge changes, and who can publish official releases.

## Project owner

XAVERTISE ERP is owned and led by the project owner, **Jaswinder Singh
(XAVERTISE)**.

The project owner:

- Has final decision-making authority over the project's direction, scope,
  architecture, roadmap, and releases.
- Approves pull requests before they are merged into `main`.
- Decides who is granted maintainer access.
- Is responsible for the repository's security and branch-protection
  settings.

## Community participation

The project is community-driven and open to everyone:

- Anyone can view the source code.
- Anyone can open issues and suggest features.
- Anyone can fork the repository.
- Anyone can submit pull requests from their fork.

Community input is actively welcomed and considered in project decisions.
Where there is disagreement, the project owner makes the final call, and the
reasoning will be explained in the relevant issue or pull request.

## Maintainers

Maintainers are people explicitly authorized by the project owner to help
review contributions and maintain the project.

- Maintainer access is granted only by the project owner, based on a track
  record of quality contributions and trust.
- Maintainers may review pull requests and, where authorized by the owner,
  merge approved changes.
- Maintainers do not gain ownership of the project, and maintainer access can
  be revoked by the owner at any time.
- Community contributors are **not** given administrator or write access by
  default; contributing happens through forks and pull requests.

There are currently no additional maintainers beyond the project owner. This
document will be updated if that changes.

## Merging changes

- All changes to the official codebase land through pull requests against
  the protected `main` branch.
- A pull request requires **owner approval** (or approval from an explicitly
  authorized maintainer) and passing required CI checks before it can be
  merged.
- Only the project owner or explicitly authorized maintainers can merge
  official changes.
- Direct pushes to `main` by contributors are not permitted; force pushes
  and branch deletion on `main` are disabled.

## Releases

- Only the project owner or explicitly authorized maintainers can publish
  official releases.
- Community members may publish their own forks and builds under the terms
  of the AGPL-3.0-only licence, but those are not official XAVERTISE ERP
  releases and must not be presented as such.

## Changing this document

Changes to governance are proposed via pull request like any other change
and require owner approval. The project owner may also update this document
directly when governance arrangements change.

# XAVERTISE ERP

A community-driven, open-source enterprise resource planning (ERP) system by
[XAVERTISE](https://xavertise.com), built in the open for small and growing
businesses that need practical business-management software without vendor
lock-in.

> **Status: pre-development / planning.**
> This repository currently contains project documentation and repository
> configuration only. **No application code has been written yet** — there is
> no frontend, backend, database schema, or ERP module in this repository at
> this stage. The application will be custom-developed by the project owner,
> learning and understanding the implementation as it is built, with community
> input through issues and pull requests.

## Vision

- A free and open-source ERP that businesses can self-host, inspect, modify,
  and extend.
- Practical, modular business management: the core workflows a business needs
  day to day, added incrementally and only when they are ready.
- Developed transparently: public source code, public issues, public feature
  discussion, and an owner-approved contribution workflow (see below).
- No artificial placeholder features: functionality ships when it is real,
  tested, and understood — not before.

## Planned technology stack

The following stack is **planned, not yet built**. It may change as design
decisions are made during development; any change will be documented here.

| Layer          | Planned technology |
| -------------- | ------------------ |
| Language       | TypeScript         |
| Frontend       | Next.js            |
| Backend        | NestJS             |
| Database       | PostgreSQL         |
| Deployment     | Docker             |

## Repository layout (current)

This repository currently holds documentation and configuration only:

- `README.md` — this file
- `LICENSE` — GNU Affero General Public License v3.0 only (AGPL-3.0-only)
- `CONTRIBUTING.md` — how to contribute
- `GOVERNANCE.md` — project governance and decision-making
- `CODE_OF_CONDUCT.md` — community standards
- `SECURITY.md` — how to report security vulnerabilities
- `.github/` — issue templates, pull request template, CODEOWNERS, and CI

Application directories will be added when development begins.

## Contributing

Everyone is welcome to participate:

- **View** the source code.
- **Open issues** to report problems or ask questions.
- **Suggest features** using the feature-request issue template.
- **Fork** the repository and **submit pull requests** from your fork.

Contribution workflow (owner approval):

1. Fork this repository and create a topic branch in your fork.
2. Make your change and open a pull request against the `main` branch here.
3. Automated CI checks must pass.
4. The project owner (or an explicitly authorized maintainer) reviews the pull
   request. **Merging requires owner approval.**
5. Contributors do not push directly to `main`; the `main` branch is
   protected, and force pushes and branch deletion are disabled.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full guide and
[GOVERNANCE.md](GOVERNANCE.md) for who can merge and publish releases.

## Security

Please do **not** report security vulnerabilities in public issues. See
[SECURITY.md](SECURITY.md) for how to report them privately.

## Licence

XAVERTISE ERP is free software licensed under the
**GNU Affero General Public License v3.0 only (AGPL-3.0-only)**.
See [LICENSE](LICENSE) for the full licence text.

Copyright © XAVERTISE / Jaswinder Singh.

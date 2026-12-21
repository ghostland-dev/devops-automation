# DevOps Automation

[![CI/CD](https://github.com/ghostland-dev/devops-automation/actions/workflows/main.yml/badge.svg)](https://github.com/ghostland-dev/devops-automation/actions/workflows/main.yml)
[![Docs](https://github.com/ghostland-dev/devops-automation/actions/workflows/pages.yml/badge.svg)](https://ghostland-dev.github.io/devops-automation/)
[![Node.js](https://img.shields.io/badge/Node.js-22-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A small Express + MariaDB API, shipped through a complete CI/CD pipeline. The application is deliberately simple; the point is everything around it: containers, automated checks, integration tests, image publishing and automatic deployment.

**Documentation:** https://ghostland-dev.github.io/devops-automation/

## What it demonstrates

| Area | Implementation |
|------|----------------|
| Containers | Multi-stage `Dockerfile`, production-only dependencies, non-root user |
| Local development | `compose.yml` with live-mounted source, MariaDB 11.4 and Adminer |
| Database bootstrap | Entrypoint runs an idempotent schema and seed script, waiting for the database |
| Code quality | ESLint locally and in CI |
| Security | `npm audit`, GitHub CodeQL and Dependabot (npm, Docker, Actions) |
| Testing | Mocha + Supertest integration tests against a real MariaDB in CI |
| Delivery | Images pushed to GitHub Container Registry, tagged by branch and commit |
| Deployment | `compose.prod.yml` (port 80) and `compose.dev.yml` (port 3001), updated by Watchtower |
| Secrets | Credentials come from the environment; nothing sensitive is committed |

## Quick start

```bash
git clone https://github.com/ghostland-dev/devops-automation.git
cd devops-automation
cp .env.example .env
docker compose up --build
```

| URL | Service |
|-----|---------|
| http://localhost:3000 | API |
| http://localhost:3000/health | Health check (API and database) |
| http://localhost:3000/post | Sample data |
| http://localhost:8081 | Adminer |

Run the tests and the linter:

```bash
docker compose exec -e NODE_ENV=test express npm test
npm run lint
```

## Pipeline

```mermaid
flowchart LR
    push[Push or PR] --> lint[ESLint]
    push --> audit[npm audit]
    push --> codeql[CodeQL]
    lint --> test[Integration tests<br/>Docker Compose + MariaDB]
    test --> publish[Build and push image<br/>ghcr.io]
    audit --> publish
    codeql --> publish
    publish --> wt[Watchtower redeploys<br/>on the server]
```

See [CI/CD pipeline](https://ghostland-dev.github.io/devops-automation/pipeline/) for the details of each job.

## Project structure

```text
app.js                        Express API (/, /health, /post)
database/init-db.js           schema and sample data, safe to run many times
docker/express/               container entrypoint
tests/                        Mocha + Supertest integration tests
compose.yml                   local development stack
compose.prod.yml              production on the server (port 80, Watchtower)
compose.dev.yml               development environment on the server (port 3001)
.github/workflows/main.yml    CI/CD pipeline
.github/dependabot.yml        dependency updates
docs/                         documentation site (MkDocs Material)
```

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Released under the [MIT License](LICENSE).

## Author

**Ismail Mouyahada**, Software Engineer and DevSecOps
- [GitHub](https://github.com/ghostland-dev)
- [LinkedIn](https://www.linkedin.com/in/ismail-mouyahada/)
- [Website](https://www.ismail-mouyahada.com)

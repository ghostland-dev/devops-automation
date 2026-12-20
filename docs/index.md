# DevOps Automation

A small Express + MariaDB API, shipped through a complete CI/CD pipeline. The application is kept simple on purpose. What matters is the delivery chain around it.

<div class="grid cards" markdown>

- **Containerized**

    A multi-stage image with production dependencies only, running as a non-root user.

- **Checked on every push**

    ESLint, `npm audit`, CodeQL, and integration tests against a real MariaDB.

- **Published automatically**

    Images go to GitHub Container Registry, tagged by branch and by commit.

- **Deployed automatically**

    Watchtower on the server pulls new images and restarts the containers.

</div>

## The application

| Endpoint | Description |
|----------|-------------|
| `GET /` | Welcome message |
| `GET /health` | `200` when the API can reach the database, `503` otherwise |
| `GET /post` | Sample posts from MariaDB |

## Next steps

- [Getting started](getting-started.md): run the stack and the tests locally.
- [CI/CD pipeline](pipeline.md): what each job does and why.
- [Deployment](deployment.md): production and development environments on a server.
- [Roadmap](roadmap.md): what is planned next.

# CI/CD pipeline

The pipeline lives in `.github/workflows/main.yml`. It runs on pushes to `main` and `develop`, and on every pull request.

```mermaid
flowchart LR
    push[Push or PR] --> lint[lint]
    push --> audit[dependency-audit]
    push --> codeql[codeql]
    lint --> test[test]
    test --> publish[publish]
    audit --> publish
    codeql --> publish
```

## Jobs

### `lint`

Installs dependencies with `npm ci` and runs ESLint with the rules in `.eslintrc.cjs`.

### `dependency-audit`

`npm audit --omit=dev --audit-level=high` fails the build if a production dependency has a known high or critical vulnerability.

### `codeql`

GitHub CodeQL scans the JavaScript code for security issues. Results show up under **Security > Code scanning**.

### `test`

An integration test with no mocks:

1. Writes a `.env` with a random, throwaway database password. No repository secret is needed.
2. Starts MariaDB and the API with `docker compose up --wait`.
3. Waits until `/health` answers.
4. Runs the Mocha + Supertest suite inside the API container.
5. Prints container logs, even when a step fails.

### `publish`

Runs only on pushes, after every check has passed. It builds the production image and pushes it to GitHub Container Registry:

| Branch | Tags |
|--------|------|
| `main` | `ghcr.io/ghostland-dev/devops-automation:main`, `:sha-<commit>` |
| `develop` | `ghcr.io/ghostland-dev/devops-automation:develop`, `:sha-<commit>` |

The job runs in the `production` or `development` GitHub environment, so you can add protection rules such as a manual approval.

## Dependabot

`.github/dependabot.yml` opens weekly pull requests for npm packages, the Docker base images and the GitHub Actions used by the workflows.

## Documentation

`.github/workflows/pages.yml` builds this site with MkDocs and publishes it to GitHub Pages when `docs/` changes.

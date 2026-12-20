# Getting started

## Requirements

- Docker with Compose v2
- Node.js 22 (only to run ESLint outside Docker)

## Start the stack

```bash
git clone https://github.com/ghostland-dev/devops-automation.git
cd devops-automation
cp .env.example .env
docker compose up --build
```

On start-up, the container entrypoint:

1. installs dependencies (development mode only, because the source is bind-mounted),
2. waits for MariaDB, creates the `posts` table and inserts sample rows if it is empty,
3. starts the API.

| URL | Service |
|-----|---------|
| http://localhost:3000 | API |
| http://localhost:8081 | Adminer (server `mariadb`, credentials from `.env`) |

## Environment variables

| Variable | Example | Description |
|----------|---------|-------------|
| `DB_HOST` | `mariadb` | Database host (the Compose service name) |
| `DB_PORT` | `3306` | Database port |
| `DB_DATABASE` | `app` | Database name |
| `DB_USER` | `app` | Database user |
| `DB_PASSWORD` | `change-me` | Database password |
| `PORT` | `3000` | API port inside the container |
| `UID`, `GID` | `1000` | Optional. User the dev container runs as, so files it writes stay yours |

## Run the checks

```bash
# Integration tests, inside the running container
docker compose exec -e NODE_ENV=test express npm test

# Lint
npm ci
npm run lint
```

```text
  API
    ✔ GET / returns a welcome message
    ✔ GET /health reports the database as up
    ✔ GET /post returns the seeded posts

  3 passing
```

## Reset the database

```bash
docker compose down
rm -rf docker/mariadb/data
```

# Deployment

The server runs two environments side by side, both from images built by CI.

| Environment | Compose file | Image tag | Port |
|-------------|--------------|-----------|------|
| Production  | `compose.prod.yml` | `main`    | 80   |
| Development | `compose.dev.yml`  | `develop` | 3001 |

## First deployment

On a server with Docker installed:

```bash
mkdir -p ~/devops-automation && cd ~/devops-automation
# copy compose.prod.yml and compose.dev.yml here, then create .env
cat > .env <<'ENV'
DB_HOST=mariadb
DB_PORT=3306
DB_DATABASE=app
DB_USER=app
DB_PASSWORD=<a long random password>
ENV
chmod 600 .env

docker compose -p devops-prod -f compose.prod.yml up -d
docker compose -p devops-dev  -f compose.dev.yml  up -d
```

Each project name (`-p`) gets its own containers, network and database volume, so production and development never share data.

If the package is private, log in first: `docker login ghcr.io` with a token that has the `read:packages` scope.

## Continuous deployment with Watchtower

`compose.prod.yml` includes [Watchtower](https://containrrr.dev/watchtower/). Every five minutes it checks the registry for a newer image of each container labelled `com.centurylinklabs.watchtower.enable=true`, pulls it and restarts the container. A push to `main` reaches production a few minutes after the pipeline finishes, with no SSH access from CI.

## Secrets

- Database credentials live only in the server's `.env` file (mode `600`), never in the repository.
- CI uses a throwaway password generated for each run.
- Images are pulled from GHCR, so the server needs no access to the source code.

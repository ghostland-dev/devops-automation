# Roadmap

What exists today and what comes next.

## Done

- [x] Multi-stage Dockerfile with a non-root runtime
- [x] Local stack with Docker Compose (API, MariaDB, Adminer)
- [x] Entrypoint that installs dependencies in development only and bootstraps the database
- [x] ESLint locally and in CI
- [x] Security checks: `npm audit`, CodeQL, Dependabot
- [x] Integration tests in CI against a real database
- [x] Images published to GitHub Container Registry
- [x] Production (port 80) and development (port 3001) environments
- [x] Automatic updates with Watchtower
- [x] Credentials passed through the environment only

## Planned

- [ ] HTTPS with a reverse proxy (Caddy or Traefik) and automatic certificates
- [ ] Ansible playbook to install Docker on the server and copy the Compose files
- [ ] Notification (Slack or Discord) when an environment is deployed
- [ ] Daily Lighthouse audit of the production site
- [ ] Container image scanning (Trivy) before publishing

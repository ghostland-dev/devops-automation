# syntax=docker/dockerfile:1

# Dependencies stage: install production dependencies only.
FROM node:26-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Production stage: application code and runtime dependencies, non-root.
FROM node:26-alpine AS production
LABEL org.opencontainers.image.source=https://github.com/ghostland-dev/devops-automation
LABEL org.opencontainers.image.description="Express + MariaDB API used to demonstrate a full CI/CD pipeline"
LABEL org.opencontainers.image.licenses=MIT
ENV NODE_ENV=production
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY package.json app.js ./
COPY database ./database
COPY docker/express/docker-entrypoint.sh /usr/local/bin/docker-entrypoint
RUN chmod +x /usr/local/bin/docker-entrypoint
USER node
EXPOSE 3000
ENTRYPOINT ["docker-entrypoint"]
CMD ["npm", "run", "start"]

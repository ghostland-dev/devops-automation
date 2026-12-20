#!/bin/sh
set -e

echo "Starting docker entrypoint (NODE_ENV=${NODE_ENV:-production})"

# In development the source is bind-mounted, so dependencies are installed at start-up.
if [ "$NODE_ENV" = "development" ]; then
  echo "Development mode: installing dependencies"
  npm install
fi

npm run db:import

echo "Entrypoint finished, starting: $*"
exec "$@"

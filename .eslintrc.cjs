module.exports = {
  root: true,
  env: { node: true, es2022: true },
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  extends: ['eslint:recommended'],
  overrides: [{ files: ['tests/**/*.js'], env: { mocha: true } }],
  ignorePatterns: ['node_modules/', 'docker/mariadb/data/', 'site/'],
};

const config = {
  // Type check TypeScript files
  '**/*.{ts,tsx}': () => 'pnpm typecheck',

  // Lint & Prettify TS and JS files
  '**/*.{js,jsx,mjs,ts,tsx}': ['eslint --fix', 'prettier --write'],

  // Prettify only Markdown and JSON files
  '**/*.{json,md,css,yml,yaml}': 'prettier --write'
};

export default config;

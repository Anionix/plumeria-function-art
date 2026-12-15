import tseslint from 'typescript-eslint';
import plumeria from '@plumeria/eslint-plugin';
export default [
  { files: ['src/**/*.{ts,tsx}'], languageOptions: { parser: tseslint.parser }, plugins: { '@plumeria': plumeria }, rules: plumeria.configs.recommended.rules },
];

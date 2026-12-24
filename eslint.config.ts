/**
 * ESLint config: the shared level from `@karmaniverous/repo-tools`, leaving
 * out what Electron Forge builds.
 *
 * @module
 */
import { createEslintConfig } from '@karmaniverous/repo-tools/eslint';

export default createEslintConfig({
  ignores: ['.vite/**', 'out/**'],
  tsconfigRootDir: import.meta.dirname,
});

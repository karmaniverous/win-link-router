/**
 * Vitest config: the shared preset from `@karmaniverous/repo-tools`. Most of
 * the code runs in Electron's main process, so tests run in Node, and those
 * that need a DOM ask for jsdom with a `@vitest-environment` comment.
 *
 * @module
 */
import { createVitestConfig } from '@karmaniverous/repo-tools/vitest';

export default createVitestConfig({
  root: import.meta.dirname,
  test: {
    environment: 'node',
    setupFiles: ['src/test/vitest.setup.ts'],
  },
});

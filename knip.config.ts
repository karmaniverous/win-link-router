/**
 * knip config: the shared preset from `@karmaniverous/repo-tools`, with the
 * renderer as an entry. knip finds the main process and the preload script in
 * the Forge config.
 *
 * @module
 */
import { createKnipConfig } from '@karmaniverous/repo-tools/knip';

export default createKnipConfig({
  root: import.meta.dirname,
  overrides: { '.': { entry: ['src/renderer.tsx'] } },
});

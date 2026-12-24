/**
 * release-it config: the shared preset from `@karmaniverous/repo-tools`. The
 * app isn't on npm: a release builds the Windows installer after the version
 * bump, before anything is committed, tagged or pushed, and attaches it to the
 * GitHub release, where the app's own updater finds it. So run a release on
 * Windows.
 *
 * @module
 */
import { createReleaseItConfig } from '@karmaniverous/repo-tools/release-it';

export default createReleaseItConfig({
  cwd: import.meta.dirname,
  afterBump: ['npm run make'],
  overrides: {
    github: {
      assets: [
        'out/make/**/RELEASES',
        'out/make/**/*.nupkg',
        'out/make/**/*.exe',
      ],
    },
  },
});

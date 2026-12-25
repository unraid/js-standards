/**
 * Concern: ignores. Build artifacts, generated files, and vendor dirs that no
 * preset should ever lint. Exported both as a raw array (to splice into a
 * repo's own `ignores`) and as a ready flat-config block.
 *
 * A pattern belongs here only if it never matches hand-written runtime code.
 * Ordinary source folder names such as `runtime` or `public` do not belong
 * here: Nuxt modules keep their code in `runtime/`, and routes can live under
 * `public/`. A repository whose build writes to such a folder ignores it in
 * its own config. Keep this list and `src/oxlint/base.json`'s ignorePatterns
 * the same; `test/ignorePatterns.test.mjs` checks both.
 *
 * Ignoring every `.d.ts` file is deliberate: declaration files hold only
 * types, and these rules are written for runtime code. The README explains
 * the decision.
 */
export const ignorePatterns = [
  "**/node_modules/**",
  "**/dist/**",
  "**/build/**",
  "**/.output/**",
  "**/.nuxt/**",
  "**/.wrangler/**",
  "**/.vite/**",
  "**/coverage/**",
  "**/*.generated.ts",
  "**/worker-configuration.d.ts",
  "**/*.d.ts",
];

export default [{ ignores: ignorePatterns }];

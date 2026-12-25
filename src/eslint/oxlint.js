/**
 * Concern: Oxlint dedupe (opt-in).
 *
 * When you run the Oxlint pre-pass (see `oxlint/base`), append this LAST in your
 * ESLint config so ESLint turns OFF every rule Oxlint already covers. That
 * avoids double-reporting and trims the slow ESLint run down to what only it can
 * do (type-aware + Vue + the quality plugins Oxlint lacks).
 *
 *   import unraid from "@unraid/js-standards/eslint/nuxt";
 *   import oxlintDisable from "@unraid/js-standards/eslint/oxlint";
 *
 *   export default [
 *     ...unraid,
 *     ...oxlintDisable(),   // must be last
 *   ];
 *
 * Deterministically derived from THIS package's `oxlint/base.json`, so the two
 * configs can never drift.
 */
import { fileURLToPath } from "node:url";
// eslint-plugin-oxlint's ESM entry only exports `default`; the builders hang off
// it as properties, so we destructure rather than named-import.
import oxlintPlugin from "eslint-plugin-oxlint";

const { buildFromOxlintConfigFile } = oxlintPlugin;

const sharedOxlintConfig = fileURLToPath(
  new URL("../oxlint/base.json", import.meta.url),
);

// eslint-plugin-oxlint also copies the Oxlint config's ignorePatterns into a
// global ignore block. For the shared base those are the same patterns every
// preset already ignores. A second copy at the end of the config would undo any
// un-ignore a repository placed before it, so leave it out.
const COPIED_IGNORES = "oxlint/oxlint-config-ignore-patterns";

/**
 * @param {string} [oxlintConfigPath] Path to the oxlint config whose enabled
 *   rules should be disabled in ESLint. Defaults to this package's shared base.
 * @returns {import("eslint").Linter.Config[]}
 */
export default function oxlintDisable(oxlintConfigPath = sharedOxlintConfig) {
  const configs = buildFromOxlintConfigFile(oxlintConfigPath);
  return oxlintConfigPath === sharedOxlintConfig
    ? configs.filter(({ name }) => name !== COPIED_IGNORES)
    : configs;
}

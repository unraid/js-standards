/**
 * Concern: code quality. Framework-agnostic. The rules that catch low-quality
 * and error-prone patterns, split by intent below:
 *
 *   - correctness footguns        (eqeqeq, no-console, no-nested-ternary…)
 *   - redundant comments          (deslop, no-warning-comments)
 *   - eslint-disable abuse        (@eslint-community/eslint-comments)
 *   - complexity / size budgets   (warn + ratchet — you can't refactor a
 *                                  backlog at once; gate new code first)
 *   - duplication                 (sonarjs — catches copy-paste)
 *   - import hygiene              (syntactic import-x rules; tsc owns resolution)
 *
 * Pure-opinion / stack-hostile rules (unicorn name/abbreviation nagging, etc.)
 * are explicitly disabled so the signal-to-noise stays high.
 */
import js from "@eslint/js";
import globals from "globals";
import unicorn from "eslint-plugin-unicorn";
import sonarjs from "eslint-plugin-sonarjs";
import importX from "eslint-plugin-import-x";
import comments from "@eslint-community/eslint-plugin-eslint-comments/configs";
import deslopPlugin from "eslint-plugin-deslop";

/**
 * Turns a rule's autofix into an editor suggestion. `eslint --fix` then leaves
 * the code alone, and the report still offers the same edit.
 *
 * @param {import("eslint").Rule.RuleModule} rule
 * @param {string} suggestion What the suggested edit does.
 * @returns {import("eslint").Rule.RuleModule}
 */
const suggestInsteadOfFix = (rule, suggestion) => ({
  ...rule,
  meta: {
    ...rule.meta,
    fixable: undefined,
    hasSuggestions: true,
    messages: { ...rule.meta.messages, suggestInsteadOfFix: suggestion },
  },
  create(context) {
    const report = ({ fix, ...descriptor }) => {
      context.report(
        fix
          ? {
              ...descriptor,
              suggest: [{ messageId: "suggestInsteadOfFix", fix }],
            }
          : descriptor,
      );
    };
    return rule.create(Object.create(context, { report: { value: report } }));
  },
});

// deslop/no-obvious-comments guesses: it flags any comment that names the
// variable declared on the next line. Its autofix deletes the comment, so
// `eslint --fix` would remove useful explanations without review.
//
// ESLint refuses two different objects under one plugin name. Two copies of
// this package can share one deslop install, so the wrapped plugin is kept on
// that install and every copy uses the same object.
const WRAPPED_DESLOP = Symbol.for("@unraid/js-standards/deslop");
deslopPlugin[WRAPPED_DESLOP] ??= {
  ...deslopPlugin,
  rules: {
    ...deslopPlugin.rules,
    "no-obvious-comments": suggestInsteadOfFix(
      deslopPlugin.rules["no-obvious-comments"],
      "Remove the comment.",
    ),
  },
};
const deslop = deslopPlugin[WRAPPED_DESLOP];

export default [
  js.configs.recommended,
  unicorn.configs.recommended,
  sonarjs.configs.recommended,
  comments.recommended,
  {
    plugins: { deslop, "import-x": importX },
    languageOptions: {
      globals: { ...globals.node },
    },
    rules: {
      // --- Correctness footguns
      eqeqeq: ["error", "always", { null: "ignore" }],
      "no-console": ["error", { allow: ["warn", "error"] }],
      "no-debugger": "error",
      "no-alert": "error",
      "no-nested-ternary": "error",
      "no-param-reassign": "error",

      // --- Redundant comments that just restate the code (heuristic → warn)
      "deslop/no-obvious-comments": "warn",
      "no-warning-comments": [
        "warn",
        {
          terms: ["todo", "fixme", "xxx", "hack", "placeholder"],
          location: "anywhere",
        },
      ],

      // --- Blanket eslint-disable abuse (silencing rules instead of fixing)
      "@eslint-community/eslint-comments/no-unlimited-disable": "error",
      "@eslint-community/eslint-comments/no-unused-disable": "error",
      "@eslint-community/eslint-comments/require-description": [
        "error",
        { ignore: ["eslint-enable"] },
      ],

      // --- Complexity / size budgets: warn + ratchet (gate new code, don't
      //     red-wall the existing backlog). Once a repo is under budget,
      //     append the "eslint/strict-size" fragment to promote the two
      //     size rules to "error"; complexity stays warn by design.
      complexity: ["warn", { max: 12 }],
      "max-depth": ["warn", 4],
      "max-nested-callbacks": ["warn", 3],
      "max-params": ["warn", 4],
      "max-lines": [
        "warn",
        { max: 400, skipBlankLines: true, skipComments: true },
      ],
      // Two-tier function length: warn at 50 (ESLint's default, the "fits on
      // a screen" nudge most teams consider healthy); the strict-size
      // fragment hard-errors at the 80-line runaway ceiling.
      "max-lines-per-function": [
        "warn",
        { max: 50, skipBlankLines: true, skipComments: true, IIFEs: true },
      ],
      "sonarjs/cognitive-complexity": ["warn", 15],

      // --- Duplication (catches copy-paste)
      "sonarjs/no-duplicate-string": ["error", { threshold: 4 }],
      "sonarjs/no-identical-functions": "error",

      // --- Import hygiene: only syntactic rules (no resolver → no false
      //     positives on Nuxt aliases / Workers virtual modules). Cycle
      //     detection is left to dependency-cruiser.
      //
      //     `no-duplicates` (default) + `consistent-type-specifier-style:
      //     prefer-top-level` + `consistent-type-imports` (separate) already
      //     converge under a single `eslint --fix`: a value + type import from
      //     one module fix to `import { value } from "m"` plus a separate
      //     `import type { … } from "m"`, which `no-duplicates` does NOT flag
      //     (pure value + pure type-only are allowed). The apparent "conflict"
      //     was a half-fixed file inspected without running the fixer to a fixed
      //     point — see test/typeImportConvergence.test.mjs.
      "import-x/no-duplicates": "error",
      "import-x/consistent-type-specifier-style": ["error", "prefer-top-level"],
      "import-x/no-mutable-exports": "error",

      // Module filenames use camelCase; package and URL directories retain their names.
      "unicorn/filename-case": [
        "error",
        { case: "camelCase", checkDirectories: false },
      ],

      // --- Unicorn: keep the sharp rules, silence the pure-opinion nagging
      //     that fights domain naming and our stack.
      "unicorn/prevent-abbreviations": "off",
      "unicorn/name-replacements": "off",
      "unicorn/consistent-boolean-name": "off",
      "unicorn/no-null": "off",
      "unicorn/prefer-top-level-await": "off",
      "unicorn/no-array-reduce": "off",
      "unicorn/prefer-ternary": "off",
      "unicorn/no-useless-undefined": "off",

      // --- Unicorn: new in v73. Rewrites every one-line `/** … */` into a
      //     three-line block. It is pure formatting preference, and adopting it
      //     here would reformat roughly 4,800 comments across consumers
      //     (unraid-e2e ~1,050, core ~3,700) as a side effect of a dependency
      //     bump. Left off so the style stays a deliberate, separately reviewed
      //     choice rather than something a major version decides for us.
      "unicorn/single-line-block-comment-style": "off",

      // --- Unicorn: rule that makes the canonical browser top-level check
      //     unspellable. `window.parent === window` is true for a top-level
      //     window (`!==` is the corresponding embedded-frame check), and every
      //     rewrite this rule accepts is rejected by another shipped rule:
      //
      //       window.parent === window        → unicorn/prefer-global-this
      //       parent === self                 → unicorn/prefer-global-this
      //       globalThis.parent === globalThis→ unicorn/no-unnecessary-global-this
      //       parent === globalThis           → sonarjs/different-types-comparison
      //
      //     The last one is not a style opinion: lib.dom types `parent`, `top`,
      //     `opener` and `MessageEvent.source` as `Window`, while `globalThis`
      //     is `typeof globalThis`. Those types do not overlap, so the
      //     type-aware rule correctly reports the comparison as always-false —
      //     which means there is no spelling of the check that satisfies the
      //     shipped set. `window` is also the *typed* global in DOM code, not a
      //     legacy alias.
      //
      //     `unicorn/no-unnecessary-global-this` still trims `globalThis.parent`
      //     to `parent` for plain member access, so the useful half is kept.
      "unicorn/prefer-global-this": "off",

      // --- Unicorn: modernization rule that outruns our runtime. The
      //     suggested API isn't shipped on our Node target yet, so its
      //     autofix rewrites working code into a call that compiles but
      //     THROWS at runtime. `Uint8Array#toBase64()`/`fromBase64()` are
      //     still TC39 Stage-3 and absent on Node 24 (the property is
      //     `undefined`), so `Buffer.from(x).toString("base64")` stays the
      //     only working call. Re-enable once the runtime ships them.
      "unicorn/prefer-uint8array-base64": "off",
    },
  },
  {
    files: ["**/*.{jsx,tsx}"],
    rules: {
      "unicorn/filename-case": [
        "error",
        {
          cases: { camelCase: true, pascalCase: true },
          checkDirectories: false,
        },
      ],
    },
  },
];

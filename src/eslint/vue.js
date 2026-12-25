/**
 * Concern: Vue / Nuxt SFCs.
 *
 * Nuxt's own flat config (SFC parsing, auto-import + generated-component
 * awareness) plus our team conventions. `createConfigForNuxt()` returns a lazy
 * FlatConfigComposer, so we resolve it to a plain array (top-level await) to
 * keep this concern spreadable.
 *
 * NB: this pulls Nuxt's bundled typescript-eslint / unicorn / import-x. When
 * composed with the `typescript` + `quality` concerns, consumers must dedupe
 * those to a single version (see README → pnpm overrides) or ESLint throws
 * "Cannot redefine plugin".
 */
import { createConfigForNuxt } from "@nuxt/eslint-config/flat";

/**
 * Nuxt's global ignores skip every folder named `public`, meant for its static
 * folders. That also hides source folders with the same name, such as
 * `server/api/public`. Ignore only the folders Nuxt serves as static files:
 * `public/` and `server/public/`, in the app and in each layer under
 * `layers/`. A repository that moves them with `dir.public` or another layer
 * folder ignores the new folder in its own config.
 */
const NUXT_ANY_PUBLIC_FOLDER = "**/public";
const NUXT_STATIC_FOLDERS = [
  "public/",
  "server/public/",
  "layers/*/public/",
  "layers/*/server/public/",
];

// createConfigForNuxt() also adds a block built from the repository's own
// .gitignore, named "gitignore". Its patterns are the repository's to keep.
const isNuxtIgnoreBlock = (config) =>
  config.name !== "gitignore" &&
  Array.isArray(config.ignores) &&
  Object.keys(config).every((key) => key === "ignores" || key === "name");

const nuxtConfigs = await createConfigForNuxt().toConfigs();
// createConfigForNuxt() builds new config objects on every call, so changing
// them here affects only this preset.
for (const config of nuxtConfigs) {
  if (isNuxtIgnoreBlock(config)) {
    config.ignores = config.ignores.flatMap((pattern) =>
      pattern === NUXT_ANY_PUBLIC_FOLDER ? NUXT_STATIC_FOLDERS : [pattern],
    );
  }
}

const FETCH_IN_SETUP_MESSAGE =
  "Load data with useFetch()/useAsyncData(), not a top-level await $fetch() in setup. Reserve $fetch() for user-triggered requests (event handlers, mutations).";

/**
 * `no-restricted-syntax` selectors that steer data-loading `$fetch()` toward
 * `useFetch()`/`useAsyncData()`. Only the two data-loading positions are flagged
 * — a top-level `await $fetch()` in `<script setup>` and `$fetch()` inside a
 * lifecycle hook — so `$fetch()` inside function bodies (event handlers,
 * mutations) is left alone. Exported so the rule can be unit-tested.
 */
export const dataLoadingFetchRestrictions = [
  {
    selector:
      "CallExpression[callee.name=/^(onMounted|onBeforeMount|onServerPrefetch)$/] CallExpression[callee.name='$fetch']",
    message:
      "Load data with useFetch()/useAsyncData(), not $fetch() in a lifecycle hook. Reserve $fetch() for user-triggered requests (event handlers, mutations).",
  },
  {
    selector:
      "Program > VariableDeclaration > VariableDeclarator > AwaitExpression > CallExpression[callee.name='$fetch']",
    message: FETCH_IN_SETUP_MESSAGE,
  },
  {
    selector:
      "Program > ExpressionStatement > AwaitExpression > CallExpression[callee.name='$fetch']",
    message: FETCH_IN_SETUP_MESSAGE,
  },
];

export default [
  ...nuxtConfigs,
  {
    rules: {
      // Nuxt auto-imports + generated component types make these noisy/wrong.
      "no-undef": "off",
      "vue/no-undef-components": "off",

      // Team conventions carried over from the existing repo configs.
      "vue/multi-word-component-names": "off",
      "vue/no-multiple-template-root": "off",
      "vue/no-v-html": "off", // HTML is sanitized before render
      "vue/require-default-prop": "warn",

      // <script setup> blocks routinely exceed the function-size budget;
      // drop it here without losing it for plain modules.
      "max-lines-per-function": "off",
    },
  },
  {
    // Preserve Vue component names and Nuxt filenames that define route URLs.
    files: [
      "**/*.vue",
      "**/pages/**",
      "**/server/api/**",
      "**/server/routes/**",
    ],
    rules: {
      "unicorn/filename-case": "off",
    },
  },
  {
    // Reserve `$fetch()` for user-triggered requests (event handlers,
    // mutations). Data loading in setup should go through
    // `useFetch()`/`useAsyncData()` so it gets SSR payload transfer, request
    // dedupe, and consistent pending/error state. We only flag the data-loading
    // positions — a top-level `await $fetch()` in <script setup> and `$fetch()`
    // inside a lifecycle hook — not `$fetch()` inside function bodies, which is
    // the correct pattern for handlers.
    //
    // NB: like `no-restricted-imports`, ESLint keeps only the LAST
    // `no-restricted-syntax` block per file — no concern above sets it, so a
    // consuming repo that adds its own must fold these selectors in (see README).
    files: ["**/*.vue"],
    rules: {
      "no-restricted-syntax": ["error", ...dataLoadingFetchRestrictions],
    },
  },
];

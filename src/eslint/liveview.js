import prettier from "eslint-config-prettier";
import globals from "globals";
import core from "./core.js";

// A page can mount several copies of one LiveView. A document-wide ID lookup
// can return a different copy, even if that copy is hidden.
const lookupMessage =
  "Find the element inside this.el or its owning LiveView. Another mounted view can use the same ID.";

const hookRestrictions = [
  "error",
  {
    selector:
      "CallExpression[callee.property.name='getElementById'][callee.object.name='document']",
    message: lookupMessage,
  },
  {
    selector:
      "CallExpression[callee.property.name='getElementById'][callee.object.property.name=/^(document|ownerDocument)$/]",
    message: lookupMessage,
  },
  {
    selector:
      "CallExpression[callee.property.name=/^querySelector(All)?$/][callee.object.name='document'][arguments.0.value=/^#/]",
    message: lookupMessage,
  },
  {
    selector:
      "CallExpression[callee.property.name=/^querySelector(All)?$/][callee.object.name='document'][arguments.0.quasis.0.value.raw=/^#/]",
    message: lookupMessage,
  },
  {
    selector:
      "CallExpression[callee.property.name=/^querySelector(All)?$/][callee.object.property.name=/^(document|ownerDocument)$/][arguments.0.value=/^#/]",
    message: lookupMessage,
  },
  {
    selector:
      "CallExpression[callee.property.name=/^querySelector(All)?$/][callee.object.property.name=/^(document|ownerDocument)$/][arguments.0.quasis.0.value.raw=/^#/]",
    message: lookupMessage,
  },
  {
    selector:
      "CallExpression[callee.property.name='handleEvent'][arguments.1.params.length=0]",
    message:
      "Every mounted copy of this hook receives a pushed event. Read a target id from the payload and ignore events for another element.",
  },
];

/**
 * Phoenix LiveView hooks are objects whose methods receive the hook as this.
 * Consumers choose the hook paths and any document-wide modules.
 * @param {{hooks: string[], scopedHooks?: string[], lookupIgnores?: string[]}} options
 * @returns {import("eslint").Linter.Config[]}
 */
export default function liveView({
  hooks,
  scopedHooks = hooks,
  lookupIgnores = [],
}) {
  return [
    ...core,
    { languageOptions: { globals: globals.browser } },
    {
      // SonarJS 4.2.3 delegates test file selection to the caller. Test
      // directories can also contain helpers and fixtures.
      files: ["**/*.{spec,test,cy}.{js,mjs,cjs,jsx,vue,ts,mts,cts,tsx}"],
      rules: { "sonarjs/no-empty-test-file": "error" },
    },
    {
      files: hooks,
      rules: {
        "unicorn/no-this-outside-of-class": "off",
        "unicorn/no-this-assignment": "off",
        "unicorn/consistent-function-scoping": "off",
        "unicorn/prefer-global-this": "off",
      },
    },
    {
      files: scopedHooks,
      ignores: lookupIgnores,
      rules: { "no-restricted-syntax": hookRestrictions },
    },
    prettier,
  ];
}

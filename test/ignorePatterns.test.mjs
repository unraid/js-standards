import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { ESLint } from "eslint";
import base from "../src/eslint/base.js";
import node from "../src/eslint/node.js";
import nuxt from "../src/eslint/nuxt.js";
import oxlintDisable from "../src/eslint/oxlint.js";
import { ignorePatterns } from "../src/eslint/ignores.js";

const oxlintBase = JSON.parse(
  readFileSync(new URL("../src/oxlint/base.json", import.meta.url), "utf8"),
);

const ignoredBy = async (config, files) => {
  const eslint = new ESLint({
    overrideConfigFile: true,
    overrideConfig: config,
  });
  const ignored = [];
  for (const file of files) {
    if (await eslint.isPathIgnored(file)) ignored.push(file);
  }
  return ignored;
};

// Folder names that are also ordinary source folders: Nuxt modules keep their
// code in runtime/, and server routes can live under public/.
const sourceFiles = [
  "runtime/handler.ts",
  "modules/runtime/plugin.ts",
  "server/runtime/entry.ts",
  "server/api/public/docs.get.ts",
  "src/public/index.ts",
];

const buildFiles = [
  "node_modules/pkg/runtime/index.js",
  "dist/index.js",
  "build/index.js",
  ".output/server/chunks/runtime/index.mjs",
  ".nuxt/types/plugins.ts",
  ".wrangler/tmp/index.js",
  "coverage/runtime/index.js",
  "src/routes.generated.ts",
  "worker-configuration.d.ts",
  "types/env.d.ts",
];

test("the ESLint and Oxlint ignore lists match", () => {
  assert.deepEqual(new Set(oxlintBase.ignorePatterns), new Set(ignorePatterns));
});

for (const [name, config] of [
  ["base", base],
  ["node", node],
  ["nuxt", nuxt],
  ["base with the Oxlint dedupe", [...base, ...oxlintDisable()]],
  ["nuxt with the Oxlint dedupe", [...nuxt, ...oxlintDisable()]],
]) {
  test(`${name} lints source folders named runtime or public`, async () => {
    assert.deepEqual(await ignoredBy(config, sourceFiles), []);
  });

  test(`${name} still ignores build, generated and declaration files`, async () => {
    assert.deepEqual(await ignoredBy(config, buildFiles), buildFiles);
  });
}

test("nuxt ignores only the root static folder", async () => {
  assert.deepEqual(
    await ignoredBy(nuxt, ["public/vendor.js", "app/public/index.ts"]),
    ["public/vendor.js"],
  );
});

test("a repository whose build writes to runtime/ ignores it itself", async () => {
  assert.deepEqual(
    await ignoredBy(
      [...node, { ignores: ["runtime/**"] }],
      ["runtime/index.mjs", "src/runtime/index.ts"],
    ),
    ["runtime/index.mjs"],
  );
});

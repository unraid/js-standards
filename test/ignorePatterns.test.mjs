import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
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

test("nuxt ignores only the folders Nuxt serves as static files", async () => {
  const staticFiles = [
    "public/vendor.js",
    "server/public/vendor.js",
    "layers/base/public/vendor.js",
    "layers/base/server/public/vendor.js",
  ];
  assert.deepEqual(
    await ignoredBy(nuxt, [
      ...staticFiles,
      "app/public/index.ts",
      "layers/base/server/api/public/docs.get.ts",
    ]),
    staticFiles,
  );
});

test("nuxt keeps a public pattern from the repository's .gitignore", () => {
  const repository = mkdtempSync(path.join(tmpdir(), "js-standards-"));
  try {
    writeFileSync(path.join(repository, ".gitignore"), "public\n");
    // The Nuxt concern reads .gitignore from the working folder when it loads.
    const script = `
      import { ESLint } from ${JSON.stringify(import.meta.resolve("eslint"))};
      const { default: nuxt } = await import(${JSON.stringify(
        new URL("../src/eslint/nuxt.js", import.meta.url).href,
      )});
      const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: nuxt });
      console.log(await eslint.isPathIgnored("web/public/a.js"));
    `;
    const output = execFileSync(
      process.execPath,
      ["--input-type=module", "--eval", script],
      { cwd: repository, encoding: "utf8", timeout: 60_000 },
    );
    assert.equal(output.trim(), "true");
  } finally {
    rmSync(repository, { recursive: true, force: true });
  }
});

test("an un-ignore before the Oxlint dedupe still applies", async () => {
  assert.deepEqual(
    await ignoredBy(
      [...base, { ignores: ["!types/**/*.d.ts"] }, ...oxlintDisable()],
      ["types/env.d.ts", "worker-configuration.d.ts"],
    ),
    ["worker-configuration.d.ts"],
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

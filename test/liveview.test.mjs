import assert from "node:assert/strict";
import { test } from "node:test";
import { ESLint } from "eslint";
import liveView from "@unraid/js-standards/eslint/liveview";

function makeLinter(options) {
  return new ESLint({
    overrideConfigFile: true,
    overrideConfig: liveView(options),
  });
}

const hooks = ["js/**/*.js"];
const lint = makeLinter({
  hooks,
  lookupIgnores: ["js/**/__tests__/**", "js/documentTheme.js"],
});

async function rules(code, filePath = "js/example.js", eslint = lint) {
  const [result] = await eslint.lintText(code, { filePath });
  assert.equal(result.fatalErrorCount, 0);
  return result.messages
    .filter(({ severity }) => severity === 2)
    .map(({ ruleId }) => ruleId);
}

const query = (selector) =>
  `export default { mounted() { this.el.querySelector('${selector}'); } };`;

test("hooks may use this.el and must scope compound selectors", async () => {
  assert.deepEqual(await rules(query(":scope [data-list] > [data-row]")), []);
  assert.deepEqual(await rules(query("[data-list] > [data-row]")), [
    "unicorn/prefer-scoped-selector",
  ]);
});

test("hooks cannot look up IDs in another mounted view", async () => {
  for (const lookup of [
    'document.getElementById("entry");',
    'window.document.getElementById("entry");',
    'document.querySelector("#entry");',
    "document.querySelectorAll(`#${id}`);",
    'window.document.querySelector("#entry");',
    "node.ownerDocument.querySelectorAll(`#${id}`);",
  ]) {
    const errors = await rules(lookup);
    assert.ok(errors.includes("no-restricted-syntax"), lookup);
  }
});

test("a pushed event handler must accept its payload", async () => {
  const errors = await rules(
    'export default { mounted() { this.handleEvent("select", () => this.el.focus()); } };',
  );
  assert.ok(errors.includes("no-restricted-syntax"));
  assert.deepEqual(
    await rules(
      'export default { mounted() { this.handleEvent("select", ({id}) => { if (id === this.el.id) this.el.focus(); }); } };',
    ),
    [],
  );
});

test("only the selected hook paths enforce scoped lookups", async () => {
  const lookup = 'document.querySelector("#entry");';
  for (const file of [
    "js/__tests__/fixture.js",
    "js/documentTheme.js",
    "other/example.js",
  ]) {
    assert.deepEqual(await rules(lookup, file), [], file);
  }
  const scoped = makeLinter({ hooks, scopedHooks: ["js/hooks/**/*.js"] });
  assert.deepEqual(await rules(lookup, "js/helper.js", scoped), []);
  assert.deepEqual(await rules(lookup, "js/hooks/card.js", scoped), [
    "no-restricted-syntax",
  ]);
});

test("empty test files fail while helper modules pass", async () => {
  for (const suffix of ["test", "spec", "cy"]) {
    assert.deepEqual(
      await rules("export const fixture = 2;", `js/empty.${suffix}.js`),
      ["sonarjs/no-empty-test-file"],
    );
  }
  assert.deepEqual(
    await rules("export const fixture = 2;", "js/__tests__/fixture.js"),
    [],
  );
});

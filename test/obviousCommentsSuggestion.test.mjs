import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { Linter } from "eslint";
import quality from "../src/eslint/quality.js";

// deslop/no-obvious-comments flags any comment that names the variable declared
// on the next line, so it also flags comments that explain why. Its autofix
// deleted them; the shipped rule offers the deletion as a suggestion instead.

const linter = new Linter();
const config = [{ files: ["**/*.js"] }, ...quality];
const COMMENT =
  "  // The total leaves out refunds, which settle a day later.\n";
const SOURCE = [
  "export function total(orders) {",
  COMMENT + "  const total = orders.length;",
  "  return total;",
  "}",
  "",
].join("\n");

test("eslint --fix keeps a comment that deslop flags", () => {
  const { output, fixed } = linter.verifyAndFix(SOURCE, config, {
    filename: path.resolve("orders.js"),
  });
  assert.equal(fixed, false);
  assert.equal(output, SOURCE);
});

test("the warning still offers removing the comment", () => {
  const messages = linter
    .verify(SOURCE, config, { filename: path.resolve("orders.js") })
    .filter(({ ruleId }) => ruleId === "deslop/no-obvious-comments");
  assert.equal(messages.length, 1);
  const [{ severity, line, fix, suggestions }] = messages;
  assert.deepEqual(
    { severity, line, fix },
    { severity: 1, line: 2, fix: undefined },
  );
  assert.equal(suggestions.length, 1);
  const [{ desc, fix: suggested }] = suggestions;
  assert.equal(desc, "Remove the comment.");
  assert.equal(SOURCE.slice(...suggested.range), COMMENT);
  assert.equal(suggested.text, "");
});

test("two copies of the quality concern load together", async () => {
  // A second module instance stands in for a second installed copy of this
  // package that shares the same deslop install.
  const { default: copy } = await import("../src/eslint/quality.js?copy");
  const messages = linter
    .verify(SOURCE, [...config, ...copy], {
      filename: path.resolve("orders.js"),
    })
    .filter(({ ruleId }) => ruleId === "deslop/no-obvious-comments");
  assert.equal(messages.length, 1);
});

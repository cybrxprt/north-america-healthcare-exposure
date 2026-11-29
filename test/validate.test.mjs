import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const summaryPath = path.join(root, "data", "summary.json");
const readmePath = path.join(root, "README.md");

const summaryRaw = fs.readFileSync(summaryPath, "utf8");
const readmeRaw = fs.readFileSync(readmePath, "utf8");
const summary = JSON.parse(summaryRaw);

test("summary matches North America protocol totals cleanly", () => {
  assert.equal(summary.status, "ok");
  assert.equal(Array.isArray(summary.by_protocol), true);
  assert.equal(summary.by_protocol.length, 7);

  const sumNa = summary.by_protocol.reduce((acc, row) => acc + row.na_total, 0);
  const sumUs = summary.by_protocol.reduce((acc, row) => acc + row.us_total, 0);
  const sumCa = summary.by_protocol.reduce((acc, row) => acc + row.ca_total, 0);

  assert.equal(sumNa, summary.totals.north_america_services);
  assert.equal(sumUs, summary.totals.united_states_services);
  assert.equal(sumCa, summary.totals.canada_services);
  assert.equal(sumUs + sumCa, sumNa);
});

test("zero IPv4 addresses or small-cell (<3) non-other regions leaked", () => {
  const ipv4Re = /\b(?:\d{1,3}\.){3}\d{1,3}\b/;
  assert.equal(ipv4Re.test(summaryRaw), false, "No IPv4 addresses permitted in public dataset");

  for (const reg of summary.united_states.all_regions) {
    if (reg.code !== "OTHER") {
      assert.ok(reg.count >= 3, `US region ${reg.code} must obey >=3 small-cell rule`);
    }
  }
  for (const reg of summary.canada.all_regions) {
    if (reg.code !== "OTHER") {
      assert.ok(reg.count >= 3, `CA province ${reg.code} must obey >=3 small-cell rule`);
    }
  }
});

test("zero em dashes in dataset or README", () => {
  assert.equal(summaryRaw.includes("\u2014"), false);
  assert.equal(readmeRaw.includes("\u2014"), false);
});

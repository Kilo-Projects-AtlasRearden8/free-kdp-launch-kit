import { test } from "node:test";
import { strictEqual, ok } from "node:assert";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const DOCS = [
  "docs/kdp-launch-checklist.md",
  "docs/kdp-pricing-worksheet.md",
  "docs/kdp-blurb-planner.md",
  "docs/kdp-review-request-log.md"
];
const HTML = DOCS.map((m) => m.replace(/\.md$/, ".html"));

function read(p) {
  return readFileSync(join(ROOT, p), "utf8");
}

function stripMd(md) {
  return md
    .replace(/#{1,6}\s+/g, "")
    .replace(/\*\*/g, "")
    .replace(/__/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/`/g, "")
    .replace(/> /g, "")
    .replace(/[-*•]\s?/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function wordCount(md) {
  return stripMd(md).split(/\s+/).filter(Boolean).length;
}

test("all four markdown docs exist", () => {
  for (const d of DOCS) {
    ok(read(d).length > 0, `${d} is non-empty`);
  }
});

test("all four html docs exist", () => {
  for (const h of HTML) {
    ok(read(h).length > 0, `${h} is non-empty`);
  }
});

test("each html doc has print styles and form fields", () => {
  for (const h of HTML) {
    const html = read(h);
    ok(/@page\s*\{/.test(html), `${h} has @page print rule`);
    ok(/media print/.test(html) || /@media print/.test(html), `${h} has print media`);
    ok(/contenteditable|<input|<form|\.blank|class="blank"/.test(html), `${h} has fillable fields`);
  }
});

test("markdown docs total at least 3000 words", () => {
  let total = 0;
  for (const d of DOCS) {
    total += wordCount(read(d));
  }
  strictEqual(total >= 3000, true, `total words ${total} must be >= 3000`);
});

test("no stubs, TODOs, or placeholder content in docs", () => {
  const markers = ["TODO", "FIXME", "STUB", "PLACEHOLDER", "Lorem ipsum", "xxx", "TBD"];
  for (const d of DOCS) {
    const md = read(d);
    for (const m of markers) {
      strictEqual(md.toUpperCase().includes(m.toUpperCase()), false, `${d} contains marker "${m}"`);
    }
  }
  for (const h of HTML) {
    const html = read(h);
    for (const m of markers) {
      strictEqual(html.toUpperCase().includes(m.toUpperCase()), false, `${h} contains marker "${m}"`);
    }
  }
});

test("idea.md has VERDICT: BUILD", () => {
  const idea = read("idea.md");
  ok(/VERDICT: BUILD/.test(idea), "idea.md must contain VERDICT: BUILD");
});

test("LICENSE has exact copyright line", () => {
  const lic = read("LICENSE");
  ok(lic.includes("Copyright (c) 2026 Asdale Dynamics, LLC"), "LICENSE must contain exact copyright line");
  ok(lic.includes("MIT License"), "LICENSE must be MIT");
});

test("README credits Asdale Dynamics and has Usage section", () => {
  const readme = read("README.md");
  ok(/Usage/.test(readme), "README must have Usage section");
  ok(/Asdale Dynamics, LLC/.test(readme), "README must credit Asdale Dynamics, LLC");
  ok(/node --test/.test(readme), "README must show how to run tests");
});

test("STATUS.md exists", () => {
  ok(read("STATUS.md").length > 0, "STATUS.md must exist and be non-empty");
});

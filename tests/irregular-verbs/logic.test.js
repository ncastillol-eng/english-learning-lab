// Run with: node --test tests/
"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const bank = require("../../question-banks/irregular-verbs/verbs.js");
const L = require("../../apps/irregular-verbs/logic.js");

const allVerbs = bank.levels.flatMap((l) => l.sublevels.flatMap((s) => s.verbs));
const find = (base) => allVerbs.find((v) => v.base === base);

// Deterministic random generator so quiz tests are repeatable.
function seeded(seed) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

test("bank has levels A1 to C1, each with 3 stages of at least 6 verbs", () => {
  assert.deepEqual(bank.levels.map((l) => l.id), ["A1", "A2", "B1", "B2", "C1"]);
  for (const level of bank.levels) {
    assert.equal(level.sublevels.length, 3, level.id);
    for (const sub of level.sublevels) {
      assert.ok(sub.id.startsWith(level.id + "."), sub.id);
      assert.ok(sub.verbs.length >= 6, sub.id);
    }
  }
});

test("every verb is complete and appears only once", () => {
  const seen = new Set();
  for (const v of allVerbs) {
    assert.ok(!seen.has(v.base), "duplicate " + v.base);
    seen.add(v.base);
    for (const key of ["base", "past", "pp", "es"]) assert.ok(v[key], v.base + " missing " + key);
    assert.ok(v.examples.some((e) => e.form === "past"), v.base + " needs a past example");
    assert.ok(v.examples.some((e) => e.form === "pp"), v.base + " needs a pp example");
    for (const ex of v.examples) {
      assert.equal(ex.text.split("___").length, 2, v.base + ": exactly one gap in '" + ex.text + "'");
      if (ex.answer) {
        const allowed = L.variants(v[ex.form]);
        L.variants(ex.answer).forEach((a) => assert.ok(allowed.includes(a), v.base + ": answer " + a));
      }
    }
  }
});

test("evaluate accepts every listed variant, ignoring case and spaces", () => {
  assert.equal(L.evaluate(find("go"), "past", "went").correct, true);
  assert.equal(L.evaluate(find("go"), "past", "  WENT ").correct, true);
  assert.equal(L.evaluate(find("learn"), "pp", "learnt").correct, true);
  assert.equal(L.evaluate(find("learn"), "pp", "learned").correct, true);
  assert.equal(L.evaluate(find("get"), "pp", "got").correct, true);
  assert.equal(L.evaluate(find("be"), "past", "were").correct, true);
  assert.equal(L.evaluate(find("be"), "past", "were", "was").correct, false);
});

test("evaluate explains typical mistakes", () => {
  assert.equal(L.evaluate(find("go"), "past", "goed").kind, "regularized");
  assert.equal(L.evaluate(find("buy"), "past", "buyed").kind, "regularized");
  assert.equal(L.evaluate(find("go"), "past", "gone").kind, "swapped");
  assert.equal(L.evaluate(find("go"), "pp", "go").kind, "base");
  assert.equal(L.evaluate(find("write"), "pp", "writen").kind, "spelling");
  assert.equal(L.evaluate(find("go"), "past", "").kind, "empty");
  assert.equal(L.evaluate(find("go"), "past", "walked").kind, "wrong");
  assert.match(L.evaluate(find("go"), "past", "goed").message, /irregular/);
});

test("patterns are detected, and ambiguous variants are skipped", () => {
  assert.equal(L.patternOf(find("cut")), "AAA");
  assert.equal(L.patternOf(find("buy")), "ABB");
  assert.equal(L.patternOf(find("come")), "ABA");
  assert.equal(L.patternOf(find("go")), "ABC");
  assert.equal(L.patternOf(find("get")), null); // got/gotten
  assert.equal(L.patternOf(find("learn")), "ABB");
});

test("stars follow the 60 / 75 / 90 percent thresholds", () => {
  assert.equal(L.stars(5, 10), 0);
  assert.equal(L.stars(6, 10), 1);
  assert.equal(L.stars(8, 10), 2);
  assert.equal(L.stars(9, 10), 3);
});

test("multiple choice options contain exactly one correct answer", () => {
  const rng = seeded(7);
  for (const v of allVerbs) {
    for (const form of ["past", "pp"]) {
      const opts = L.choices(v, form, allVerbs.filter((x) => x !== v), rng);
      assert.equal(opts.length, 4, v.base);
      assert.equal(new Set(opts).size, 4, v.base + " duplicates");
      assert.equal(opts.filter((o) => L.evaluate(v, form, o).correct).length, 1, v.base + " " + form);
    }
  }
});

test("quizzes have the requested length and only the level's question types", () => {
  for (const level of bank.levels) {
    for (const sub of level.sublevels) {
      const quiz = L.buildQuiz(sub.verbs, level.id, 10, seeded(42));
      assert.equal(quiz.length, 10);
      const allowed = Object.keys(L.LEVEL_MIX[level.id]).concat("type");
      for (const q of quiz) {
        assert.ok(allowed.includes(q.type), level.id + " " + q.type);
        assert.ok(sub.verbs.includes(q.verb) || q.type === "pattern");
        if (q.type === "pattern") assert.ok(q.options.includes(q.answer));
        if (q.type === "context") assert.ok(q.sentence.includes("___"));
      }
    }
  }
});

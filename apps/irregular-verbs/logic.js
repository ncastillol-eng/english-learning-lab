/*
 * Pure logic for Irregular Verbs Lab: answer checking, feedback,
 * verb patterns and quiz generation. No DOM access, so it can be
 * tested with Node (see tests/irregular-verbs/).
 */
(function (root) {
  "use strict";

  var FORM_LABEL = { past: "past simple", pp: "past participle" };
  var PASS_RATIO = 0.6;

  var PATTERNS = {
    AAA: { code: "A-A-A", label: "All three forms are the same", example: "cut – cut – cut" },
    ABB: { code: "A-B-B", label: "Past simple = past participle", example: "buy – bought – bought" },
    ABA: { code: "A-B-A", label: "Past participle = base form", example: "come – came – come" },
    AAB: { code: "A-A-B", label: "Past simple = base form", example: "beat – beat – beaten" },
    ABC: { code: "A-B-C", label: "All three forms are different", example: "go – went – gone" }
  };

  // Question types allowed at each CEFR level, with relative weights.
  var LEVEL_MIX = {
    A1: { choose: 6, type: 2, context: 2 },
    A2: { choose: 3, type: 3, context: 4 },
    B1: { choose: 2, type: 3, context: 3, pattern: 2 },
    B2: { type: 3, context: 3, table: 2, pattern: 2 },
    C1: { type: 2, context: 4, table: 3, pattern: 1 }
  };

  function variants(value) {
    return String(value).split("/").map(function (v) { return v.trim(); }).filter(Boolean);
  }

  function normalize(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[‘’]/g, "'")
      .replace(/\s+/g, " ")
      .trim();
  }

  function regularize(base) {
    if (/e$/.test(base)) return base + "d";
    if (/[^aeiou]y$/.test(base)) return base.slice(0, -1) + "ied";
    return base + "ed";
  }

  function distance(a, b) {
    var prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length];
  }

  function formsLine(verb) {
    return verb.base + " → " + verb.past.replace(/\//g, " / ") + " → " + verb.pp.replace(/\//g, " / ");
  }

  function patternKey(base, past, pp) {
    if (base === past && past === pp) return "AAA";
    if (past === pp) return "ABB";
    if (base === pp) return "ABA";
    if (base === past) return "AAB";
    return "ABC";
  }

  // Returns the pattern key, or null when spelling variants give different patterns.
  function patternOf(verb) {
    var keys = {};
    var past = variants(verb.past), pp = variants(verb.pp);
    // Same number of variants means they go in pairs (learned/learned, learnt/learnt).
    var paired = past.length === pp.length;
    past.forEach(function (p, i) {
      pp.forEach(function (q, j) {
        if (!paired || i === j) keys[patternKey(verb.base, p, q)] = true;
      });
    });
    var list = Object.keys(keys);
    return list.length === 1 ? list[0] : null;
  }

  /*
   * Checks one answer and explains the result.
   * form: "past" | "pp"; accepted: optional override (for example "was").
   */
  function evaluate(verb, form, input, accepted) {
    var answer = normalize(input);
    var ok = variants(accepted || verb[form]).map(normalize);
    var otherForm = form === "past" ? "pp" : "past";
    var result = { correct: false, kind: "wrong", input: answer, expected: ok.join(" / ") };

    if (ok.indexOf(answer) !== -1) {
      result.correct = true;
      result.kind = "exact";
      result.message = "Correct!";
    } else if (!answer) {
      result.kind = "empty";
      result.message = "No answer. The " + FORM_LABEL[form] + " of '" + verb.base + "' is '" + result.expected + "'.";
    } else if (answer === regularize(verb.base) || answer === verb.base + "ed") {
      result.kind = "regularized";
      result.message = "'" + answer + "' is not correct: '" + verb.base + "' is irregular, so it doesn't take -ed here. The " +
        FORM_LABEL[form] + " is '" + result.expected + "'.";
    } else if (variants(verb[otherForm]).map(normalize).indexOf(answer) !== -1) {
      result.kind = "swapped";
      result.message = "'" + answer + "' is the " + FORM_LABEL[otherForm] + ". You need the " + FORM_LABEL[form] + ": '" + result.expected + "'.";
    } else if (answer === normalize(verb.base)) {
      result.kind = "base";
      result.message = "'" + answer + "' is the base form. The " + FORM_LABEL[form] + " is '" + result.expected + "'.";
    } else if (ok.some(function (o) { return distance(answer, o) <= (o.length > 5 ? 2 : 1); })) {
      result.kind = "spelling";
      result.message = "Almost! Check the spelling: '" + result.expected + "'.";
    } else {
      result.message = "The " + FORM_LABEL[form] + " of '" + verb.base + "' is '" + result.expected + "'.";
    }
    return result;
  }

  function explanation(verb) {
    var key = patternOf(verb);
    var text = formsLine(verb);
    if (key) text += " · Pattern " + PATTERNS[key].code + ": " + PATTERNS[key].label.toLowerCase() + ".";
    if (verb.note) text += " " + verb.note;
    return text;
  }

  function stars(correct, total) {
    var r = total ? correct / total : 0;
    if (r >= 0.9) return 3;
    if (r >= 0.75) return 2;
    if (r >= PASS_RATIO) return 1;
    return 0;
  }

  function shuffle(list, rng) {
    var a = list.slice(), i, j, t;
    rng = rng || Math.random;
    for (i = a.length - 1; i > 0; i--) {
      j = Math.floor(rng() * (i + 1));
      t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function choices(verb, form, pool, rng) {
    var correct = variants(verb[form])[0];
    var accepted = variants(verb[form]).map(normalize);
    var other = form === "past" ? "pp" : "past";
    var candidates = [regularize(verb.base)]
      .concat(variants(verb[other]), [verb.base])
      .concat(shuffle(pool, rng).map(function (v) { return variants(v[form])[0]; }));
    var picked = [];
    candidates.forEach(function (c) {
      var n = normalize(c);
      if (picked.length < 3 && accepted.indexOf(n) === -1 && picked.indexOf(n) === -1) picked.push(n);
    });
    return shuffle([correct].concat(picked), rng);
  }

  function typeSequence(levelId, count, rng) {
    var mix = LEVEL_MIX[levelId] || LEVEL_MIX.A1;
    var total = 0, seq = [], key;
    for (key in mix) total += mix[key];
    for (key in mix) {
      for (var i = 0; i < Math.round((mix[key] / total) * count); i++) seq.push(key);
    }
    while (seq.length < count) seq.push(Object.keys(mix)[0]);
    return shuffle(seq.slice(0, count), rng);
  }

  function buildQuiz(verbs, levelId, count, rng) {
    rng = rng || Math.random;
    var types = typeSequence(levelId, count, rng);
    var order = [];
    var withPattern = verbs.filter(function (v) { return patternOf(v); });

    return types.map(function (type, i) {
      if (!order.length) order = shuffle(verbs, rng);
      var verb = order.pop();
      if (type === "pattern") {
        if (!withPattern.length) type = "type";
        else if (!patternOf(verb)) verb = withPattern[Math.floor(rng() * withPattern.length)];
      }
      var form = rng() < 0.5 ? "past" : "pp";
      var q = { id: i, type: type, verb: verb, form: form };

      if (type === "choose") {
        q.options = choices(verb, form, verbs.filter(function (v) { return v !== verb; }), rng);
      } else if (type === "context") {
        var ex = verb.examples[Math.floor(rng() * verb.examples.length)];
        q.form = ex.form;
        q.sentence = ex.text;
        q.accepted = ex.answer || null;
      } else if (type === "pattern") {
        var keys = ["AAA", "ABB", "ABA", "ABC"];
        var own = patternOf(verb);
        if (keys.indexOf(own) === -1) keys[0] = own;
        q.options = keys;
        q.answer = own;
      }
      return q;
    });
  }

  var api = {
    FORM_LABEL: FORM_LABEL,
    PASS_RATIO: PASS_RATIO,
    PATTERNS: PATTERNS,
    LEVEL_MIX: LEVEL_MIX,
    variants: variants,
    normalize: normalize,
    regularize: regularize,
    distance: distance,
    formsLine: formsLine,
    patternOf: patternOf,
    evaluate: evaluate,
    explanation: explanation,
    stars: stars,
    shuffle: shuffle,
    choices: choices,
    buildQuiz: buildQuiz
  };

  root.VerbLogic = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);

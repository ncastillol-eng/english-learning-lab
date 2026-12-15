/*
 * Irregular Verbs Lab — UI and navigation.
 * Content comes from question-banks/irregular-verbs/verbs.js;
 * answer logic lives in logic.js.
 */
(function () {
  "use strict";

  var bank = window.IRREGULAR_VERBS_BANK;
  var L = window.VerbLogic;
  var STORAGE_KEY = "ell-irregular-verbs-v1";
  var QUIZ_LENGTH = 10;
  var CHALLENGE_LENGTH = 12;
  var main = document.getElementById("main");

  var TYPE_LABEL = {
    choose: "Choose the form",
    type: "Write the form",
    context: "Complete the sentence",
    pattern: "Find the pattern",
    table: "Complete the table"
  };

  // ---------- Progress (stored only in this browser) ----------
  var progress = loadProgress();

  function loadProgress() {
    try {
      var data = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (data && data.stages) return data;
    } catch (e) { /* storage unavailable: progress lasts for this visit only */ }
    return { stages: {}, xp: 0, openAll: false };
  }

  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (e) { /* ignore */ }
    updateTopbar();
  }

  function stageStars(id) {
    return (progress.stages[id] && progress.stages[id].stars) || 0;
  }

  function totalStars() {
    return Object.keys(progress.stages).reduce(function (sum, id) { return sum + stageStars(id); }, 0);
  }

  function updateTopbar() {
    document.getElementById("xp").textContent = progress.xp;
    document.getElementById("star-total").textContent = totalStars();
  }

  // ---------- Content helpers ----------
  function findLevel(id) {
    return bank.levels.filter(function (l) { return l.id === id; })[0];
  }

  function findStage(id) {
    var found = null;
    bank.levels.forEach(function (level) {
      level.sublevels.forEach(function (sub, i) {
        if (sub.id === id) found = { level: level, sub: sub, index: i };
      });
    });
    return found;
  }

  function levelVerbs(level) {
    return level.sublevels.reduce(function (all, s) { return all.concat(s.verbs); }, []);
  }

  function isUnlocked(level, index) {
    if (progress.openAll || index === 0) return true;
    return stageStars(level.sublevels[index - 1].id) > 0;
  }

  function challengeUnlocked(level) {
    return progress.openAll || level.sublevels.every(function (s) { return stageStars(s.id) > 0; });
  }

  function levelStats(level) {
    var max = (level.sublevels.length + 1) * 3;
    var got = level.sublevels.reduce(function (n, s) { return n + stageStars(s.id); }, 0) + stageStars(level.id);
    return { got: got, max: max, pct: Math.round((got / max) * 100) };
  }

  // ---------- Small render helpers ----------
  function esc(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function starsHtml(n, label) {
    var out = '<span class="stars" role="img" aria-label="' + (label || n + " of 3 stars") + '">';
    for (var i = 1; i <= 3; i++) out += i <= n ? "★" : '<span class="off">★</span>';
    return out + "</span>";
  }

  function progressBar(pct, label) {
    return '<div class="progress" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
      pct + '"><span style="width:' + pct + '%"></span></div>';
  }

  function render(html, levelId) {
    main.innerHTML = html;
    if (levelId) main.setAttribute("data-level", levelId); else main.removeAttribute("data-level");
    var heading = main.querySelector("h1");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
      document.title = heading.textContent + " · Irregular Verbs Lab";
    }
    window.scrollTo(0, 0);
  }

  var canSpeak = "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
  function speak(text) {
    if (!canSpeak) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.85;
    window.speechSynthesis.speak(u);
  }

  // ---------- Screens ----------
  function renderHome() {
    var verbCount = bank.levels.reduce(function (n, l) { return n + levelVerbs(l).length; }, 0);
    var stageCount = bank.levels.reduce(function (n, l) { return n + l.sublevels.length; }, 0);

    var cards = bank.levels.map(function (level) {
      var s = levelStats(level);
      return '<a class="card" href="#/level/' + level.id + '" data-level="' + level.id + '">' +
        '<div class="card-head"><span class="level-badge">' + level.id + '</span>' +
        '<div><h3>' + esc(level.title) + '</h3><p class="meta">' + level.sublevels.length + ' stages · ' +
        levelVerbs(level).length + ' verbs</p></div></div>' +
        '<p class="meta">' + esc(level.description) + '</p>' +
        progressBar(s.pct, level.id + " progress") +
        '<p class="meta">★ ' + s.got + ' / ' + s.max + ' stars</p></a>';
    }).join("");

    var patterns = ["AAA", "ABB", "ABA", "ABC"].map(function (k) {
      var p = L.PATTERNS[k];
      return '<div><strong>' + p.code + '</strong>' + esc(p.label) + '<br><span class="meta">' + esc(p.example) + '</span></div>';
    }).join("");

    render(
      '<section class="hero" aria-labelledby="hero-title">' +
        '<h1 id="hero-title">Master English irregular verbs</h1>' +
        '<p>Learn the past simple and past participle step by step, from A1 to C1. Study with flashcards, practice with quizzes and beat each level challenge.</p>' +
        '<div class="actions"><a class="btn btn-primary" href="#/level/' + suggestedLevel() + '">Continue learning</a>' +
        '<a class="btn btn-secondary" href="#/level/A1">Start at A1</a></div>' +
        '<div class="hero-stats"><div><strong>' + bank.levels.length + '</strong>levels</div>' +
        '<div><strong>' + stageCount + '</strong>stages</div><div><strong>' + verbCount + '</strong>verbs</div></div>' +
      '</section>' +
      '<h2 class="section-title">Choose your level</h2>' +
      '<p class="lead">Every level has three stages and a final challenge. Get at least one star in a stage to unlock the next one.</p>' +
      '<div class="grid">' + cards + '</div>' +
      '<h2 class="section-title">Spot the pattern</h2>' +
      '<p class="lead">Irregular verbs are easier to remember in groups. Compare the base form, the past simple and the past participle:</p>' +
      '<div class="pattern-guide">' + patterns + '</div>' +
      '<div class="actions"><label class="chip"><input type="checkbox" id="open-all"' + (progress.openAll ? " checked" : "") +
        '> Open all stages (teacher mode)</label>' +
        '<button class="btn btn-ghost" type="button" id="reset">Reset my progress</button></div>' +
      '<p class="footer-note">Your progress is saved only in this browser. No personal data is collected.</p>'
    );

    document.getElementById("open-all").addEventListener("change", function (e) {
      progress.openAll = e.target.checked;
      saveProgress();
    });
    document.getElementById("reset").addEventListener("click", function () {
      if (window.confirm("Delete all your stars and XP? This cannot be undone.")) {
        progress = { stages: {}, xp: 0, openAll: false };
        saveProgress();
        renderHome();
      }
    });
  }

  function suggestedLevel() {
    for (var i = 0; i < bank.levels.length; i++) {
      if (stageStars(bank.levels[i].id) === 0) return bank.levels[i].id;
    }
    return bank.levels[bank.levels.length - 1].id;
  }

  function renderLevel(id) {
    var level = findLevel(id);
    if (!level) return renderHome();
    var s = levelStats(level);

    var steps = level.sublevels.map(function (sub, i) {
      var open = isUnlocked(level, i);
      var inner = '<span class="step" aria-hidden="true">' + (open ? i + 1 : "🔒") + '</span>' +
        '<div class="body"><span class="tag">Stage ' + sub.id + '</span><h3>' + esc(sub.title) + '</h3>' +
        '<p class="meta">' + sub.verbs.map(function (v) { return v.base; }).join(", ") + '</p></div>' +
        starsHtml(stageStars(sub.id));
      return '<li>' + (open
        ? '<a class="card" href="#/stage/' + sub.id + '">' + inner + '</a>'
        : '<div class="card is-locked" aria-label="Stage ' + sub.id + ', locked. Get one star in the previous stage to unlock it.">' + inner + '</div>') + '</li>';
    }).join("");

    var bossOpen = challengeUnlocked(level);
    var bossInner = '<span class="step" aria-hidden="true">' + (bossOpen ? "🏆" : "🔒") + '</span>' +
      '<div class="body"><span class="tag">Level challenge</span><h3>' + level.id + ' final challenge</h3>' +
      '<p class="meta">' + CHALLENGE_LENGTH + ' mixed questions with all ' + levelVerbs(level).length + ' verbs of the level.</p></div>' +
      starsHtml(stageStars(level.id));
    steps += '<li>' + (bossOpen
      ? '<a class="card boss" href="#/quiz/' + level.id + '">' + bossInner + '</a>'
      : '<div class="card boss is-locked" aria-label="Final challenge, locked. Complete all stages to unlock it.">' + bossInner + '</div>') + '</li>';

    render(
      '<a class="back" href="#/">← All levels</a>' +
      '<div class="level-header"><span class="level-badge">' + level.id + '</span>' +
      '<div><h1>' + esc(level.title) + '</h1><p>' + esc(level.description) + '</p></div></div>' +
      '<div style="margin-top:var(--space-4)">' + progressBar(s.pct, level.id + " progress") +
      '<p class="meta" style="margin-top:var(--space-2)">★ ' + s.got + ' / ' + s.max + ' stars</p></div>' +
      '<ol class="path" aria-label="Stages">' + steps + '</ol>',
      level.id
    );
  }

  function renderStage(id) {
    var found = findStage(id);
    if (!found || !isUnlocked(found.level, found.index)) return renderLevel(found ? found.level.id : "A1");
    var sub = found.sub;

    var rows = sub.verbs.map(function (v) {
      return '<tr><td class="form">' + esc(v.base) + '</td><td class="form">' + esc(v.past.replace(/\//g, " / ")) +
        '</td><td class="form">' + esc(v.pp.replace(/\//g, " / ")) + '</td><td class="es" lang="es">' + esc(v.es) + '</td></tr>';
    }).join("");

    render(
      '<a class="back" href="#/level/' + found.level.id + '">← ' + found.level.id + ' stages</a>' +
      '<span class="tag" style="color:var(--level);font-weight:700">Stage ' + sub.id + '</span>' +
      '<h1>' + esc(sub.title) + '</h1>' +
      '<p class="lead">Study the ' + sub.verbs.length + ' verbs below, review them with flashcards, then take the quiz. ' +
        'You need 60% to earn a star and unlock the next stage.</p>' +
      '<div class="actions"><a class="btn btn-primary" href="#/quiz/' + sub.id + '">Start quiz</a>' +
      '<a class="btn btn-secondary" href="#/cards/' + sub.id + '">Flashcards</a></div>' +
      '<div class="table-wrap"><table><caption class="visually-hidden">Verbs in stage ' + sub.id + '</caption>' +
      '<thead><tr><th scope="col">Base form</th><th scope="col">Past simple</th><th scope="col">Past participle</th><th scope="col">Spanish</th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table></div>' +
      '<p class="meta" style="margin-top:var(--space-3)">Best result: ' + starsHtml(stageStars(sub.id)) + '</p>',
      found.level.id
    );
  }

  // ---------- Flashcards ----------
  function renderCards(id, index, flipped) {
    var found = findStage(id);
    if (!found) return renderHome();
    var verbs = found.sub.verbs;
    index = (index + verbs.length) % verbs.length;
    var v = verbs[index];
    var key = L.patternOf(v);

    var front = '<span class="hint">Base form</span><span class="big">' + esc(v.base) + '</span>' +
      '<span class="hint">Do you remember the past simple and the past participle? Press to check.</span>';
    var back = '<div class="forms">' +
      '<div><small>Base</small><strong>' + esc(v.base) + '</strong></div>' +
      '<div><small>Past simple</small><strong>' + esc(v.past.replace(/\//g, " / ")) + '</strong></div>' +
      '<div><small>Past participle</small><strong>' + esc(v.pp.replace(/\//g, " / ")) + '</strong></div></div>' +
      '<span class="hint" lang="es">Spanish: ' + esc(v.es) + '</span>' +
      (key ? '<span class="hint">Pattern ' + L.PATTERNS[key].code + ' · ' + esc(L.PATTERNS[key].label) + '</span>' : "") +
      (v.note ? '<span class="hint">' + esc(v.note) + '</span>' : "") +
      '<ul class="examples">' + v.examples.map(function (ex) {
        var word = L.variants(ex.answer || v[ex.form])[0];
        return '<li>' + esc(ex.text).replace("___", "<strong>" + esc(word) + "</strong>") + '</li>';
      }).join("") + '</ul>';

    render(
      '<a class="back" href="#/stage/' + id + '">← Stage ' + id + '</a>' +
      '<h1>Flashcards · ' + esc(found.sub.title) + '</h1>' +
      '<div class="flash-wrap">' +
      '<p class="meta" aria-live="polite">Card ' + (index + 1) + ' of ' + verbs.length + '</p>' +
      '<button class="flashcard" type="button" id="card" aria-pressed="' + flipped + '" aria-label="' +
        (flipped ? "Card showing all forms of " + esc(v.base) + ". Press to hide." : "Base form: " + esc(v.base) + ". Press to show the answer.") + '">' +
        (flipped ? back : front) + '</button>' +
      '<div class="flash-nav">' +
        '<button class="btn btn-secondary" type="button" id="prev">← Previous</button>' +
        (canSpeak ? '<button class="btn btn-ghost" type="button" id="say">🔊 Listen</button>' : "") +
        '<button class="btn btn-secondary" type="button" id="next">Next →</button></div>' +
      '<div class="actions" style="justify-content:center"><a class="btn btn-primary" href="#/quiz/' + id + '">I\'m ready: start quiz</a></div>' +
      '</div>',
      found.level.id
    );

    var card = document.getElementById("card");
    card.addEventListener("click", function () { renderCards(id, index, !flipped); document.getElementById("card").focus(); });
    document.getElementById("prev").addEventListener("click", function () { renderCards(id, index - 1, false); document.getElementById("prev").focus(); });
    document.getElementById("next").addEventListener("click", function () { renderCards(id, index + 1, false); document.getElementById("next").focus(); });
    if (canSpeak) {
      document.getElementById("say").addEventListener("click", function () {
        speak(v.base + ". " + L.variants(v.past).join(", or ") + ". " + L.variants(v.pp).join(", or ") + ".");
      });
    }
  }

  // ---------- Quiz ----------
  var quiz = null;

  function startQuiz(id) {
    var level = findLevel(id);
    var stage = level ? null : findStage(id);
    if (level && !challengeUnlocked(level)) return renderLevel(level.id);
    if (!level && (!stage || !isUnlocked(stage.level, stage.index))) return renderHome();

    var lvl = level || stage.level;
    var verbs = level ? levelVerbs(level) : stage.sub.verbs;
    var length = level ? CHALLENGE_LENGTH : QUIZ_LENGTH;
    quiz = {
      id: id,
      level: lvl,
      title: level ? lvl.id + " final challenge" : "Stage " + stage.sub.id + " · " + stage.sub.title,
      questions: L.buildQuiz(verbs, lvl.id, length),
      index: 0,
      correct: 0,
      streak: 0,
      bestStreak: 0,
      xp: 0,
      mistakes: [],
      answered: false
    };
    renderQuestion();
  }

  function questionHtml(q) {
    var v = q.verb;
    var form = L.FORM_LABEL[q.form];
    var showHint = q.level === "A1" || q.level === "A2";
    var html = '<p class="kind">' + TYPE_LABEL[q.type] + '</p>';

    if (q.type === "choose") {
      html += '<h1 id="q-title">Choose the ' + form + ' of <span class="verb">' + esc(v.base) + '</span></h1>' +
        '<div class="options" role="group" aria-labelledby="q-title">' + q.options.map(function (o, i) {
          return '<button class="option" type="button" data-value="' + esc(o) + '"><span class="key" aria-hidden="true">' + (i + 1) + '</span>' + esc(o) + '</button>';
        }).join("") + '</div>';
    } else if (q.type === "pattern") {
      html += '<h1 id="q-title">Which pattern does <span class="verb">' + esc(v.base) + '</span> follow?</h1>' +
        '<p class="meta">Think of its three forms: base, past simple and past participle.</p>' +
        '<div class="options" role="group" aria-labelledby="q-title">' + q.options.map(function (k, i) {
          var p = L.PATTERNS[k];
          return '<button class="option" type="button" data-value="' + k + '"><span class="key" aria-hidden="true">' + (i + 1) + '</span>' +
            '<span>' + p.code + ' · ' + esc(p.label) + '<small>like ' + esc(p.example) + '</small></span></button>';
        }).join("") + '</div>';
    } else if (q.type === "type") {
      html += '<h1 id="q-title">Write the ' + form + ' of <span class="verb">' + esc(v.base) + '</span></h1>' +
        '<form id="answer-form" novalidate><div class="field"><label for="a1">' + form.charAt(0).toUpperCase() + form.slice(1) + ' of "' + esc(v.base) + '"</label>' +
        '<input id="a1" name="a1" autocomplete="off" autocapitalize="off" spellcheck="false"></div>' +
        '<div class="actions"><button class="btn btn-primary" type="submit">Check</button></div></form>';
    } else if (q.type === "context") {
      var parts = esc(q.sentence).split("___");
      html += '<h1 id="q-title">Complete the sentence with <span class="verb">' + esc(v.base) + '</span></h1>' +
        '<p class="sentence">' + parts[0] + '<span class="gap" aria-label="blank">' + '&nbsp;?&nbsp;' + '</span>' + (parts[1] || "") + '</p>' +
        '<form id="answer-form" novalidate><div class="field"><label for="a1">Correct form of "' + esc(v.base) + '"' +
        (showHint ? " (" + form + ")" : "") + '</label>' +
        '<input id="a1" name="a1" autocomplete="off" autocapitalize="off" spellcheck="false"></div>' +
        '<div class="actions"><button class="btn btn-primary" type="submit">Check</button></div></form>';
    } else if (q.type === "table") {
      html += '<h1 id="q-title">Complete the forms of <span class="verb">' + esc(v.base) + '</span></h1>' +
        '<form id="answer-form" novalidate><div class="fields-row">' +
        '<div class="field"><label for="a1">Past simple</label><input id="a1" autocomplete="off" autocapitalize="off" spellcheck="false"></div>' +
        '<div class="field"><label for="a2">Past participle</label><input id="a2" autocomplete="off" autocapitalize="off" spellcheck="false"></div></div>' +
        '<div class="actions"><button class="btn btn-primary" type="submit">Check</button></div></form>';
    }
    return html;
  }

  function renderQuestion() {
    var q = quiz.questions[quiz.index];
    q.level = quiz.level.id;
    quiz.answered = false;
    var total = quiz.questions.length;
    var pct = Math.round((quiz.index / total) * 100);

    render(
      '<div class="quiz-top"><a class="btn btn-ghost" href="#/' + (quiz.id === quiz.level.id ? "level/" + quiz.level.id : "stage/" + quiz.id) +
        '" aria-label="Quit quiz">✕</a>' + progressBar(pct, "Quiz progress") +
        '<span class="count">' + (quiz.index + 1) + ' / ' + total + '</span>' +
        '<span class="streak" aria-label="Streak: ' + quiz.streak + ' correct answers in a row">🔥 ' + quiz.streak + '</span></div>' +
      '<p class="meta">' + esc(quiz.title) + '</p>' +
      '<section class="question" aria-labelledby="q-title">' + questionHtml(q) +
      '<div class="feedback" id="feedback" role="status" aria-live="polite"></div></section>',
      quiz.level.id
    );

    Array.prototype.forEach.call(main.querySelectorAll(".option"), function (btn) {
      btn.addEventListener("click", function () { answerChoice(btn.getAttribute("data-value")); });
    });
    var form = document.getElementById("answer-form");
    if (form) {
      form.addEventListener("submit", function (e) { e.preventDefault(); answerTyped(); });
      document.getElementById("a1").focus();
    }
  }

  function answerChoice(value) {
    if (quiz.answered) return;
    var q = quiz.questions[quiz.index];
    var result;
    if (q.type === "pattern") {
      var ok = value === q.answer;
      result = { correct: ok, message: ok ? "Correct!" : "'" + q.verb.base + "' follows the " + L.PATTERNS[q.answer].code + " pattern." };
    } else {
      result = L.evaluate(q.verb, q.form, value);
    }
    Array.prototype.forEach.call(main.querySelectorAll(".option"), function (btn) {
      var val = btn.getAttribute("data-value");
      var right = q.type === "pattern" ? val === q.answer : L.evaluate(q.verb, q.form, val).correct;
      btn.disabled = true;
      if (right) btn.classList.add("is-correct");
      else if (val === value) btn.classList.add("is-wrong");
      if (right || val === value) {
        btn.insertAdjacentHTML("beforeend", '<span class="visually-hidden">' + (right ? " (correct answer)" : " (your answer)") + '</span>');
      }
    });
    finishAnswer(q, [result], value);
  }

  function answerTyped() {
    if (quiz.answered) return;
    var q = quiz.questions[quiz.index];
    var results = [];
    var a1 = document.getElementById("a1");
    if (q.type === "table") {
      var a2 = document.getElementById("a2");
      results.push(L.evaluate(q.verb, "past", a1.value));
      results.push(L.evaluate(q.verb, "pp", a2.value));
      markInput(a1, results[0].correct);
      markInput(a2, results[1].correct);
    } else {
      results.push(L.evaluate(q.verb, q.form, a1.value, q.type === "context" ? q.accepted : null));
      markInput(a1, results[0].correct);
    }
    var submit = main.querySelector("#answer-form button[type=submit]");
    if (submit) submit.remove();
    finishAnswer(q, results, results.map(function (r) { return r.input || "(empty)"; }).join(" / "));
  }

  function markInput(input, ok) {
    input.readOnly = true;
    input.classList.add(ok ? "is-correct" : "is-wrong");
    input.setAttribute("aria-invalid", ok ? "false" : "true");
  }

  function finishAnswer(q, results, given) {
    quiz.answered = true;
    var ok = results.every(function (r) { return r.correct; });
    var gained = 0;
    if (ok) {
      quiz.correct++;
      quiz.streak++;
      quiz.bestStreak = Math.max(quiz.bestStreak, quiz.streak);
      gained = 10 + Math.min(10, (quiz.streak - 1) * 2);
      quiz.xp += gained;
    } else {
      quiz.streak = 0;
      quiz.mistakes.push({ q: q, given: given, messages: results.filter(function (r) { return !r.correct; }).map(function (r) { return r.message; }) });
    }

    var why = L.explanation(q.verb);
    var messages = ok ? [] : results.filter(function (r) { return !r.correct; }).map(function (r) { return r.message; });
    var last = quiz.index === quiz.questions.length - 1;

    document.getElementById("feedback").innerHTML =
      '<div class="box ' + (ok ? "ok" : "bad") + '"><strong>' + (ok ? "Correct! +" + gained + " XP" : "Not quite") + '</strong>' +
      messages.map(function (m) { return "<p>" + esc(m) + "</p>"; }).join("") +
      '<p class="why">' + esc(why) + '</p></div>' +
      '<div class="actions"><button class="btn btn-primary" type="button" id="continue">' + (last ? "See results" : "Next question →") + '</button></div>';

    var streak = main.querySelector(".streak");
    if (streak) {
      streak.textContent = "🔥 " + quiz.streak;
      streak.setAttribute("aria-label", "Streak: " + quiz.streak + " correct answers in a row");
    }
    var next = document.getElementById("continue");
    next.addEventListener("click", function () {
      if (last) renderResults();
      else { quiz.index++; renderQuestion(); }
    });
    next.focus();
  }

  function renderResults() {
    var total = quiz.questions.length;
    var pct = Math.round((quiz.correct / total) * 100);
    var earned = L.stars(quiz.correct, total);
    var prev = progress.stages[quiz.id] || { stars: 0, best: 0 };
    progress.stages[quiz.id] = { stars: Math.max(prev.stars, earned), best: Math.max(prev.best, pct) };
    progress.xp += quiz.xp;
    saveProgress();

    var isChallenge = quiz.id === quiz.level.id;
    var nextHref = null, nextLabel = "";
    if (earned > 0) {
      if (isChallenge) {
        var li = bank.levels.indexOf(quiz.level);
        if (bank.levels[li + 1]) { nextHref = "#/level/" + bank.levels[li + 1].id; nextLabel = "Go to " + bank.levels[li + 1].id + " →"; }
      } else {
        var st = findStage(quiz.id);
        var nextSub = st.level.sublevels[st.index + 1];
        nextHref = nextSub ? "#/stage/" + nextSub.id : "#/quiz/" + st.level.id;
        nextLabel = nextSub ? "Next stage: " + nextSub.id + " →" : "Take the " + st.level.id + " final challenge →";
      }
    }

    var message = earned === 3 ? "Excellent! You really know these verbs." :
      earned === 2 ? "Great work! A little more practice and you'll get 3 stars." :
      earned === 1 ? "Good! You passed. Review your mistakes to improve." :
      "Keep practicing. Review the flashcards and try again — you need 60% to pass.";

    var review = quiz.mistakes.map(function (m) {
      return '<li><strong>' + esc(m.q.verb.base) + '</strong> — you answered: <em>' + esc(m.given) + '</em>' +
        m.messages.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join("") +
        '<p class="why">' + esc(L.explanation(m.q.verb)) + '</p></li>';
    }).join("");

    render(
      '<section class="results">' +
      '<p class="meta">' + esc(quiz.title) + '</p>' +
      '<h1>' + (earned > 0 ? "Stage complete!" : "Almost there") + '</h1>' +
      '<p class="score">' + pct + '%</p>' +
      starsHtml(earned, "You earned " + earned + " of 3 stars") +
      '<p>' + quiz.correct + ' of ' + total + ' correct · +' + quiz.xp + ' XP · best streak ' + quiz.bestStreak + '</p>' +
      '<p class="lead" style="margin:0 auto">' + message + '</p>' +
      '<div class="actions" style="justify-content:center">' +
        (nextHref ? '<a class="btn btn-primary" href="' + nextHref + '">' + nextLabel + '</a>' : "") +
        '<button class="btn btn-secondary" type="button" id="retry">Try again</button>' +
        '<a class="btn btn-ghost" href="#/level/' + quiz.level.id + '">Back to ' + quiz.level.id + '</a></div>' +
      (review ? '<h2 class="section-title">Review your mistakes</h2><ul class="review">' + review + '</ul>' : "") +
      '</section>',
      quiz.level.id
    );
    var id = quiz.id;
    document.getElementById("retry").addEventListener("click", function () { startQuiz(id); });
  }

  // Number keys 1–4 choose an option; Enter moves on after feedback.
  document.addEventListener("keydown", function (e) {
    if (!quiz || !main.querySelector(".question") || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target && e.target.tagName === "INPUT") return;
    var n = parseInt(e.key, 10);
    var options = main.querySelectorAll(".option");
    if (!quiz.answered && n >= 1 && n <= options.length) {
      e.preventDefault();
      options[n - 1].click();
    }
  });

  // ---------- Router ----------
  function route() {
    var parts = (location.hash || "#/").replace(/^#\/?/, "").split("/");
    var view = parts[0], id = decodeURIComponent(parts[1] || "");
    if (view !== "quiz") quiz = null;
    if (view === "level") renderLevel(id);
    else if (view === "stage") renderStage(id);
    else if (view === "cards") renderCards(id, 0, false);
    else if (view === "quiz") startQuiz(id);
    else renderHome();
  }

  if (!bank || !L) {
    main.innerHTML = '<p class="noscript">The verb bank could not be loaded.</p>';
    return;
  }
  updateTopbar();
  window.addEventListener("hashchange", route);
  route();
})();

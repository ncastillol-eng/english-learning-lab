"use strict";

const units = JSON.parse(document.querySelector("#lesson-content").textContent).units;
const activity = document.querySelector("#activity");
const feedback = document.querySelector("#feedback");
const progress = document.querySelector("#progress");
const title = document.querySelector("#title");
const steps = [...document.querySelectorAll("[data-stage]")];
const tracked = ["match", "build", "quiz", "speak"];
const states = new Map(units.map((unit) => [unit.id, loadState(unit)]));
let lesson = units[0];
let state = states.get(lesson.id);
let dragged = null;

function storageKey(unit) {
  return "english-learning-lab:" + unit.id;
}

function loadState(unit) {
  const saved = { completed: new Set(), built: new Set(), builderIndex: 0, selected: [] };
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey(unit)) || "[]");
    if (Array.isArray(stored)) tracked.filter((key) => stored.includes(key)).forEach((key) => saved.completed.add(key));
  } catch {
    // Access can be unavailable when an HTML file is opened in a restricted viewer.
  }
  return saved;
}

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function button(label, action, className = "primary") {
  const node = element("button", label, className);
  node.type = "button";
  node.addEventListener("click", action);
  return node;
}

function announce(value) {
  feedback.textContent = value;
}

function progressText(unit) {
  return states.get(unit.id).completed.size + " of " + tracked.length + " activities complete";
}

function updateProgress() {
  progress.textContent = progressText(lesson);
  units.forEach((unit) => {
    document.querySelector('[data-unit-progress="' + unit.id + '"]').textContent = progressText(unit);
  });
}

function finish(stage) {
  state.completed.add(stage);
  updateProgress();
  try {
    localStorage.setItem(storageKey(lesson), JSON.stringify([...state.completed]));
  } catch {
    // The current session can continue without local persistence.
  }
}

function open(stage, focus = true) {
  steps.forEach((step) => {
    if (step.dataset.stage === stage) step.setAttribute("aria-current", "step");
    else step.removeAttribute("aria-current");
  });
  activity.replaceChildren();
  announce("");
  stages[stage]();
  if (focus) {
    const heading = activity.querySelector("h2");
    heading.tabIndex = -1;
    heading.focus();
  }
}

function heading(text, instructions) {
  activity.append(element("h2", text), element("p", instructions));
}

function actions(...buttons) {
  const group = element("div", "", "actions");
  group.append(...buttons);
  activity.append(group);
}

function learn() {
  const content = lesson.learn;
  heading(content.title, content.instructions);
  if (content.examples) {
    const examples = element("div", "", "examples");
    content.examples.forEach((example) => {
      const card = element("div", "", "example");
      card.append(element("strong", example.label), ...example.lines.map((line) => element("p", line)));
      examples.append(card);
    });
    activity.append(examples);
  }
  if (content.dialogue) {
    const list = element("ol", "", "dialogue");
    content.dialogue.forEach((turn) => {
      const item = element("li");
      item.append(element("strong", turn.speaker + ":"), document.createTextNode(" " + turn.line));
      list.append(item);
    });
    activity.append(list);
  }
  actions(button(content.action, () => open("match")));
}

function match() {
  const content = lesson.match;
  heading(content.title, content.instructions);
  const grid = element("div", "", "match-grid");
  const answers = content.items.map((item) => item.answer).sort();
  const inputs = content.items.map((item) => {
    const label = element("label", item.prompt);
    const select = element("select");
    select.append(new Option(content.placeholder, ""), ...answers.map((answer) => new Option(answer, answer)));
    select.addEventListener("change", () => announce(""));
    label.append(select);
    grid.append(label);
    return select;
  });
  activity.append(grid);
  actions(button("Check matches", () => {
    const count = inputs.filter((input, index) => input.value === content.items[index].answer).length;
    if (count === inputs.length) {
      finish("match");
      announce(content.success);
      return;
    }
    const firstMiss = inputs.findIndex((input, index) => input.value !== content.items[index].answer);
    inputs[firstMiss].focus();
    announce(count + " of " + inputs.length + " correct. " + content.retry);
  }), button("Build sentences", () => open("build"), "secondary"));
}

function moveToken(index, target) {
  state.selected = state.selected.filter((entry) => entry !== index);
  if (target !== null) {
    const position = state.selected.indexOf(target);
    if (position === -1) state.selected.push(index);
    else state.selected.splice(position, 0, index);
  }
  open("build", false);
  activity.querySelector('[data-token="' + index + '"]').focus();
}

function dropOn(node, move) {
  node.addEventListener("dragover", (event) => event.preventDefault());
  node.addEventListener("drop", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (dragged !== null) move(dragged);
    dragged = null;
  });
}

function build() {
  const rounds = lesson.build.items;
  const round = rounds[state.builderIndex];
  heading("Build a sentence", "Tap or drag the tiles into the answer box. Tap a tile in your answer to return it.");
  activity.append(element("p", "Sentence " + (state.builderIndex + 1) + " of " + rounds.length + " · " + round.hint));
  const bank = element("div", "", "bank tokens");
  bank.setAttribute("aria-label", "Available tiles");
  const sentence = element("div", "", "sentence tokens");
  sentence.setAttribute("aria-label", "Your sentence");
  dropOn(bank, (index) => moveToken(index, null));
  dropOn(sentence, (index) => moveToken(index, -1));

  function tile(index, inAnswer) {
    const node = button(round.tokens[index], () => moveToken(index, inAnswer ? null : -1), "token");
    node.dataset.token = index;
    node.draggable = true;
    node.addEventListener("dragstart", (event) => {
      dragged = index;
      event.dataTransfer.setData("text/plain", String(index));
      event.dataTransfer.effectAllowed = "move";
    });
    node.addEventListener("dragend", () => { dragged = null; });
    if (inAnswer) dropOn(node, (source) => {
      if (source !== index) moveToken(source, index);
    });
    return node;
  }

  round.order.filter((index) => !state.selected.includes(index)).forEach((index) => bank.append(tile(index, false)));
  state.selected.forEach((index) => sentence.append(tile(index, true)));
  if (state.selected.length === 0) sentence.append(element("span", "Your sentence goes here."));
  activity.append(bank, sentence);

  const last = state.builderIndex + 1 === rounds.length;
  const next = button(last ? "Take the quiz" : "Next sentence", () => {
    if (last) {
      open("quiz");
      return;
    }
    state.builderIndex += 1;
    state.selected = [];
    open("build");
  }, "secondary");
  next.disabled = !state.built.has(state.builderIndex);
  actions(button("Check sentence", () => {
    const right = state.selected.length === round.tokens.length && state.selected.every((value, index) => value === index);
    if (!right) {
      announce(state.selected.length < round.tokens.length ? "Use all the tiles before checking." : lesson.build.retry);
      return;
    }
    state.built.add(state.builderIndex);
    if (state.built.size === rounds.length) finish("build");
    announce("Correct! " + round.tokens.join(" "));
    next.disabled = false;
  }), next);
  if (state.builderIndex > 0) actions(button("Previous sentence", () => {
    state.builderIndex -= 1;
    state.selected = [];
    open("build");
  }, "secondary"));
}

function quiz() {
  const content = lesson.quiz;
  heading(content.title, content.instructions);
  const form = element("form");
  const explanations = [];
  content.items.forEach((item, index) => {
    const field = element("fieldset");
    field.append(element("legend", (index + 1) + ". " + item.prompt));
    item.options.forEach((name, choice) => {
      const label = element("label", "", "option");
      const input = element("input");
      input.type = "radio";
      input.name = "question-" + index;
      input.value = choice;
      input.addEventListener("change", () => {
        explanations[index].textContent = "";
        announce("");
      });
      label.append(input, document.createTextNode(name));
      field.append(label);
    });
    const explanation = element("p");
    explanation.hidden = true;
    explanations.push(explanation);
    field.append(explanation);
    form.append(field);
  });
  const submit = element("button", "Check answers", "primary");
  submit.type = "submit";
  form.append(submit);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const unanswered = content.items.findIndex((_, index) => !data.has("question-" + index));
    if (unanswered !== -1) {
      form.querySelector('[name="question-' + unanswered + '"]').focus();
      announce("Choose an answer for question " + (unanswered + 1) + ".");
      return;
    }
    let score = 0;
    content.items.forEach((item, index) => {
      const right = Number(data.get("question-" + index)) === item.answer;
      if (right) score += 1;
      explanations[index].hidden = false;
      explanations[index].textContent = (right ? "Correct. " : "Try again. ") + item.why;
    });
    if (score === content.items.length) finish("quiz");
    announce(score + " of " + content.items.length + " correct. Read the feedback below each question.");
  });
  activity.append(form);
  actions(button("Go to speaking", () => open("speak"), "secondary"));
}

function speak() {
  const content = lesson.speak;
  heading(content.title, content.instructions);
  const list = element("ul", "", "checklist");
  const checks = content.checklist.map((prompt) => {
    const item = element("li");
    const label = element("label");
    const input = element("input");
    input.type = "checkbox";
    label.append(input, document.createTextNode(prompt));
    item.append(label);
    list.append(item);
    return input;
  });
  activity.append(list);
  actions(button("Finish speaking", () => {
    const unchecked = checks.find((input) => !input.checked);
    if (unchecked) {
      unchecked.focus();
      announce("Practise each step and tick it when you’re done.");
      return;
    }
    finish("speak");
    announce(state.completed.size === tracked.length ? lesson.title + " complete!" : "Speaking complete. You can revisit any activity above.");
  }));
}

function renderSummary(text) {
  const summary = document.querySelector("#summary");
  summary.replaceChildren(...text.split("**").map((part, index) => (index % 2 ? element("strong", part) : document.createTextNode(part))));
}

function renderTitle(text) {
  const words = text.split(" ");
  title.replaceChildren();
  words.forEach((word, index) => {
    if (index) title.append(element("br"));
    title.append(index ? word.toLowerCase() : word);
  });
  title.append(element("span", "."));
}

function renderPath() {
  const list = document.querySelector("#units");
  units.forEach((unit) => {
    const item = element("li");
    const link = element("a", "", "unit-link");
    link.href = "#" + unit.id;
    link.dataset.unit = unit.id;
    const progressLabel = element("span", "", "unit-progress");
    progressLabel.dataset.unitProgress = unit.id;
    link.append(element("strong", "Unit " + unit.unit + " · " + unit.title), progressLabel);
    item.append(link);
    list.append(item);
  });
}

function showUnit(unit, focusTitle) {
  lesson = unit;
  state = states.get(unit.id);
  document.title = "English Learning Lab · " + unit.title;
  document.querySelector("#level").textContent = unit.level + " · Unit " + unit.unit;
  document.querySelector("#lesson").setAttribute("aria-label", unit.title + " lesson");
  document.querySelectorAll("[data-art]").forEach((art) => { art.hidden = art.dataset.art !== unit.art; });
  document.querySelectorAll("[data-unit]").forEach((link) => {
    if (link.dataset.unit === unit.id) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  renderTitle(unit.title);
  renderSummary(unit.summary);
  updateProgress();
  open("learn", false);
  if (focusTitle) {
    title.tabIndex = -1;
    title.focus();
  }
}

function unitFromHash() {
  return units.find((unit) => "#" + unit.id === window.location.hash);
}

const stages = { learn, match, build, quiz, speak };
steps.forEach((step) => step.addEventListener("click", () => open(step.dataset.stage)));
document.querySelector("#start").addEventListener("click", () => open("learn"));
document.querySelector(".skip").addEventListener("click", (event) => {
  event.preventDefault();
  const heading = activity.querySelector("h2");
  heading.tabIndex = -1;
  heading.focus();
});
document.querySelector("#reset").addEventListener("click", () => {
  if (!window.confirm("Reset your progress for " + lesson.title + "?")) return;
  state.completed.clear();
  state.built.clear();
  state.selected = [];
  state.builderIndex = 0;
  try {
    localStorage.removeItem(storageKey(lesson));
  } catch {
    // Storage may be unavailable.
  }
  updateProgress();
  open("learn");
  announce("Lesson progress reset.");
});
window.addEventListener("hashchange", () => {
  const unit = unitFromHash();
  if (unit && unit !== lesson) showUnit(unit, true);
});
renderPath();
showUnit(unitFromHash() || units[0], false);

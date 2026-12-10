"use strict";

const lesson = JSON.parse(document.querySelector("#lesson-content").textContent);
const activity = document.querySelector("#activity");
const feedback = document.querySelector("#feedback");
const progress = document.querySelector("#progress");
const steps = [...document.querySelectorAll("[data-stage]")];
const tracked = ["match", "build", "quiz", "speak"];
const storageKey = "english-learning-lab:" + lesson.id;
const completed = new Set();
const built = new Set();
let builderIndex = 0;
let selected = [];
let dragged = null;

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
  if (Array.isArray(saved)) tracked.filter((key) => saved.includes(key)).forEach((key) => completed.add(key));
} catch {
  // Access can be unavailable when an HTML file is opened in a restricted viewer.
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

function updateProgress() {
  progress.textContent = completed.size + " of " + tracked.length + " activities complete";
}

function finish(stage) {
  completed.add(stage);
  updateProgress();
  try {
    localStorage.setItem(storageKey, JSON.stringify([...completed]));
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

function heading(title, instructions) {
  activity.append(element("h2", title), element("p", instructions));
}

function actions(...buttons) {
  const group = element("div", "", "actions");
  group.append(...buttons);
  activity.append(group);
}

function learn() {
  heading("What’s in your town?", "Use there is for one thing. Use there are for two or more things.");
  const examples = element("div", "", "examples");
  [
    ["One place", "There is a library.", "Is there a café? Yes, there is."],
    ["More than one", "There are two shops.", "There aren’t any bus stops."]
  ].forEach(([label, first, second]) => {
    const card = element("div", "", "example");
    card.append(element("strong", label), element("p", first), element("p", second));
    examples.append(card);
  });
  activity.append(examples);
  actions(button("Practice the words", () => open("match")));
}

function match() {
  heading("Match the places", "Choose the word for each definition.");
  const grid = element("div", "", "match-grid");
  const words = lesson.vocabulary.map((item) => item.word).sort();
  const inputs = lesson.vocabulary.map((item) => {
    const label = element("label", item.definition);
    const select = element("select");
    select.append(new Option("Choose a word", ""), ...words.map((word) => new Option(word, word)));
    select.addEventListener("change", () => announce(""));
    label.append(select);
    grid.append(label);
    return select;
  });
  activity.append(grid);
  actions(button("Check matches", () => {
    const count = inputs.filter((input, index) => input.value === lesson.vocabulary[index].word).length;
    if (count === inputs.length) {
      finish("match");
      announce("All six matches are correct.");
      return;
    }
    const firstMiss = inputs.findIndex((input, index) => input.value !== lesson.vocabulary[index].word);
    inputs[firstMiss].focus();
    announce(count + " of " + inputs.length + " correct. Read this definition again and try another word.");
  }), button("Build sentences", () => open("build"), "secondary"));
}

function moveToken(index, target) {
  selected = selected.filter((entry) => entry !== index);
  if (target !== null) {
    const position = selected.indexOf(target);
    if (position === -1) selected.push(index);
    else selected.splice(position, 0, index);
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
  const round = lesson.builders[builderIndex];
  heading("Build a sentence", "Tap or drag the tiles into the answer box. Tap a tile in your answer to return it.");
  activity.append(element("p", "Sentence " + (builderIndex + 1) + " of " + lesson.builders.length + " · " + round.hint));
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

  round.order.filter((index) => !selected.includes(index)).forEach((index) => bank.append(tile(index, false)));
  selected.forEach((index) => sentence.append(tile(index, true)));
  if (selected.length === 0) sentence.append(element("span", "Your sentence goes here."));
  activity.append(bank, sentence);

  const next = button(builderIndex + 1 === lesson.builders.length ? "Take the quiz" : "Next sentence", () => {
    if (builderIndex + 1 === lesson.builders.length) {
      open("quiz");
      return;
    }
    builderIndex += 1;
    selected = [];
    open("build");
  }, "secondary");
  next.disabled = !built.has(builderIndex);
  actions(button("Check sentence", () => {
    const right = selected.length === round.tokens.length && selected.every((value, index) => value === index);
    if (!right) {
      announce(selected.length < round.tokens.length ? "Use all the tiles before checking." : "Try again. For a statement, start with There. For a question, start with Is.");
      return;
    }
    built.add(builderIndex);
    if (built.size === lesson.builders.length) finish("build");
    announce("Correct! " + round.tokens.join(" "));
    next.disabled = false;
  }), next);
  if (builderIndex > 0) actions(button("Previous sentence", () => {
    builderIndex -= 1;
    selected = [];
    open("build");
  }, "secondary"));
}

function quiz() {
  heading("Check your English", "Choose one answer for each sentence.");
  const form = element("form");
  const explanations = [];
  lesson.quiz.forEach((item, index) => {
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
    const unanswered = lesson.quiz.findIndex((_, index) => !data.has("question-" + index));
    if (unanswered !== -1) {
      form.querySelector('[name="question-' + unanswered + '"]').focus();
      announce("Choose an answer for question " + (unanswered + 1) + ".");
      return;
    }
    let score = 0;
    lesson.quiz.forEach((item, index) => {
      const right = Number(data.get("question-" + index)) === item.answer;
      if (right) score += 1;
      explanations[index].hidden = false;
      explanations[index].textContent = (right ? "Correct. " : "Try again. ") + item.why;
    });
    if (score === lesson.quiz.length) finish("quiz");
    announce(score + " of " + lesson.quiz.length + " correct. Read the feedback below each question.");
  });
  activity.append(form);
  actions(button("Go to speaking", () => open("speak"), "secondary"));
}

function speak() {
  heading("Show me your town", "Tell a partner about your neighbourhood, or practise on your own.");
  const list = element("ul", "", "checklist");
  const prompts = [
    "I named one place. · There is a café near my house.",
    "I named two or more places. · There are two parks.",
    "I asked a question. · Is there a library near your house?"
  ];
  const checks = prompts.map((prompt) => {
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
    announce(completed.size === tracked.length ? "Around Town complete!" : "Speaking complete. You can revisit any activity above.");
  }));
}

const stages = { learn, match, build, quiz, speak };
steps.forEach((step) => step.addEventListener("click", () => open(step.dataset.stage)));
document.querySelector("#start").addEventListener("click", () => open("learn"));
document.querySelector("#reset").addEventListener("click", () => {
  if (!window.confirm("Reset your progress for Around Town?")) return;
  completed.clear();
  built.clear();
  selected = [];
  builderIndex = 0;
  try {
    localStorage.removeItem(storageKey);
  } catch {
    // Storage may be unavailable.
  }
  updateProgress();
  open("learn");
  announce("Lesson progress reset.");
});
updateProgress();
open("learn", false);

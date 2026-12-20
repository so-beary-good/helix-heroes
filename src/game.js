// Helix Heroes — game UI controller.

import { CODON_TABLE, DNA_BASES } from "./dna.js";
import { LEVELS } from "./levels.js";
import { dnaWarriorSvg } from "./characters.js";
import { mountBackground } from "./background.js";

const state = {
  levelIndex: 0,
  score: 0,
  streak: 0,
  puzzle: null,
  built: "", // player-built sequence for pairing/transcription levels
  character: null, // chosen DNA warrior: "sword" | "spear" | "shield"
};

const app = document.getElementById("app");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderHeader() {
  const header = el("header", "hud");
  const level = LEVELS[state.levelIndex];
  if (state.character) {
    const badge = el("span", "hud-character");
    badge.innerHTML = dnaWarriorSvg(state.character);
    header.append(badge);
  }
  header.append(
    el("span", "hud-item", `Level ${state.levelIndex + 1}/${LEVELS.length}: ${level.title}`),
    el("span", "hud-item", `Score: ${state.score}`),
    el("span", "hud-item", `Streak: ${state.streak}`),
  );
  return header;
}

function baseButton(base, onClick) {
  const btn = el("button", `base base-${base.toLowerCase()}`, base);
  btn.addEventListener("click", onClick);
  return btn;
}

// Sequence-building input used by pairing and transcription levels.
function sequenceBuilder(bases, onChange) {
  const wrap = el("div", "builder");
  const display = el("div", "builder-display", "Click bases to build your answer");
  const controls = el("div", "builder-controls");
  for (const base of bases) {
    controls.append(baseButton(base, () => {
      state.built += base;
      onChange();
    }));
  }
  const clear = el("button", "btn", "Clear");
  clear.addEventListener("click", () => {
    state.built = "";
    onChange();
  });
  const submit = el("button", "btn btn-primary", "Check");
  submit.addEventListener("click", () => submitAnswer(state.built));
  controls.append(clear, submit);
  wrap.append(display, controls);
  wrap.update = () => {
    display.textContent = state.built || "Click bases to build your answer";
  };
  return wrap;
}

function renderPairing(puzzle) {
  const section = el("section", "level");
  section.append(el("h2", null, "Base Pairing"));
  section.append(el("p", "prompt", puzzle.prompt));
  section.append(el("div", "sequence", `DNA:  ${puzzle.sequence}`));
  const builder = sequenceBuilder(DNA_BASES, () => builder.update());
  section.append(builder);
  return section;
}

function renderTranscription(puzzle) {
  const section = el("section", "level");
  section.append(el("h2", null, "Transcription"));
  section.append(el("p", "prompt", puzzle.prompt));
  section.append(el("div", "sequence", `DNA:  ${puzzle.sequence}`));
  const builder = sequenceBuilder(["A", "U", "G", "C"], () => builder.update());
  section.append(builder);
  return section;
}

function renderTranslation(puzzle) {
  const section = el("section", "level");
  section.append(el("h2", null, "Translation"));
  section.append(el("p", "prompt", puzzle.prompt));
  section.append(el("div", "sequence", `mRNA: ${puzzle.sequence}`));

  const chart = el("details", "codon-chart");
  chart.append(el("summary", null, "Show codon chart"));
  const grid = el("div", "codon-grid");
  for (const [codon, [code, name]] of Object.entries(CODON_TABLE)) {
    grid.append(el("span", "codon", `${codon} → ${code}`));
  }
  chart.append(grid);
  section.append(chart);

  const answers = puzzle.codons.map(() => "");
  const rows = el("div", "codon-rows");
  puzzle.codons.forEach((codon, i) => {
    const row = el("div", "codon-row");
    row.append(el("span", "codon-label", codon));
    const select = el("select");
    select.append(new Option("— pick —", ""));
    const seen = new Set();
    for (const [code, name] of Object.values(CODON_TABLE)) {
      if (seen.has(code) || code === "Stop") continue;
      seen.add(code);
      select.append(new Option(`${code} — ${name}`, code));
    }
    select.addEventListener("change", () => { answers[i] = select.value; });
    row.append(select);
    rows.append(row);
  });
  section.append(rows);

  const submit = el("button", "btn btn-primary", "Check");
  submit.addEventListener("click", () => submitAnswer(answers));
  section.append(submit);
  return section;
}

function renderMutation(puzzle) {
  const section = el("section", "level");
  section.append(el("h2", null, "Mutation Spotter"));
  section.append(el("p", "prompt", puzzle.prompt));
  section.append(el("div", "sequence", `Original: ${puzzle.original}`));
  section.append(el("div", "sequence", `Mutated:  ${puzzle.mutated}`));

  const positions = el("div", "position-row");
  puzzle.original.split("").forEach((_, i) => {
    const btn = el("button", "position", String(i + 1));
    btn.addEventListener("click", () => submitAnswer(i + 1));
    positions.append(btn);
  });
  section.append(positions);
  return section;
}

const RENDERERS = {
  pairing: renderPairing,
  transcription: renderTranscription,
  translation: renderTranslation,
  mutation: renderMutation,
};

const CHARACTERS = [
  { id: "sword", name: "Sword", tag: "slash slash!" },
  { id: "spear", name: "Spear", tag: "stab stab!" },
  { id: "shield", name: "Shield", tag: "block block!" },
];

function renderCharacterSelect() {
  const section = el("section", "level character-select");
  section.append(el("h1", "game-title", "Helix Heroes"));
  section.append(el("h2", null, "Choose your DNA warrior"));
  section.append(el("p", "prompt", "Every hero starts as a double helix. Pick your weapon!"));
  const cards = el("div", "character-cards");
  for (const c of CHARACTERS) {
    const card = el("button", "character-card");
    const pic = el("span", "character-pic");
    pic.innerHTML = dnaWarriorSvg(c.id);
    card.append(pic, el("span", "character-name", c.name), el("span", "character-tag", c.tag));
    card.addEventListener("click", () => {
      state.character = c.id;
      renderLevel();
    });
    cards.append(card);
  }
  section.append(cards);
  app.replaceChildren(section);
}

function renderLevel() {
  const level = LEVELS[state.levelIndex];
  state.puzzle = level.generate(Math.random);
  state.built = "";
  app.replaceChildren(renderHeader(), RENDERERS[level.id](state.puzzle));
}

function submitAnswer(input) {
  const level = LEVELS[state.levelIndex];
  const correct = level.check(state.puzzle, input);
  const feedback = el("div", `feedback ${correct ? "correct" : "wrong"}`,
    correct ? "Correct! +100 points" : `Not quite — the answer was: ${formatAnswer(state.puzzle)}`);
  state.score += correct ? 100 : 0;
  state.streak = correct ? state.streak + 1 : 0;
  app.append(feedback);

  setTimeout(() => {
    if (correct) {
      state.levelIndex = (state.levelIndex + 1) % LEVELS.length;
    }
    renderLevel();
  }, correct ? 1200 : 2500);
}

function formatAnswer(puzzle) {
  if (Array.isArray(puzzle.answer)) return puzzle.answer.join(", ");
  return String(puzzle.answer);
}

mountBackground();

if (state.character) {
  renderLevel();
} else {
  renderCharacterSelect();
}

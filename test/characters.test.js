import { test } from "node:test";
import assert from "node:assert/strict";

import { dnaWarriorSvg } from "../src/characters.js";

test("renders an svg for each weapon", () => {
  for (const weapon of ["sword", "spear", "shield"]) {
    const svg = dnaWarriorSvg(weapon);
    assert.match(svg, /^<svg /);
    assert.match(svg, /<\/svg>$/);
    assert.ok(svg.includes(`with ${weapon}`)); // aria-label
  }
});

test("contains helix strands, rungs and a face", () => {
  const svg = dnaWarriorSvg("sword");
  assert.ok((svg.match(/<path/g) || []).length >= 4); // strands, smile, arms
  assert.ok((svg.match(/<line/g) || []).length >= 4); // rungs
  assert.ok(svg.includes("<circle")); // head, eyes, blush
});

test("weapon-specific parts", () => {
  assert.ok(dnaWarriorSvg("sword").includes("<polygon")); // blade
  assert.ok(dnaWarriorSvg("spear").includes('stroke="#b45309"')); // shaft
  assert.ok(dnaWarriorSvg("shield").includes('fill="#3b82f6"')); // shield body
});

test("rejects unknown weapons", () => {
  assert.throws(() => dnaWarriorSvg("axe"), /Unknown weapon/);
});

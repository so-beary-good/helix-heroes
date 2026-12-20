import { test } from "node:test";
import assert from "node:assert/strict";

import { decorSvg } from "../src/decor.js";

test("corgi svg has ears, head and face", () => {
  const svg = decorSvg("corgi");
  assert.match(svg, /^<svg /);
  assert.ok(svg.includes('aria-label="Corgi"'));
  assert.equal((svg.match(/<polygon/g) || []).length, 4); // ears + inner ears
  assert.ok(svg.includes("<ellipse")); // head, muzzle, nose
});

test("dna svg has strands, rungs and a face", () => {
  const svg = decorSvg("dna");
  assert.match(svg, /^<svg /);
  assert.ok(svg.includes('aria-label="DNA strand cartoon"'));
  assert.equal((svg.match(/<path/g) || []).length, 3); // strands + smile
  assert.equal((svg.match(/<line/g) || []).length, 3); // rungs
});

test("rejects unknown decor", () => {
  assert.throws(() => decorSvg("cat"), /Unknown decor/);
});

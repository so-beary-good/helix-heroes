import { test } from "node:test";
import assert from "node:assert/strict";

import {
  dnaComplement,
  complementStrand,
  transcribe,
  codonToAminoAcid,
  toCodons,
  mrnaToProtein,
  findMutations,
  randomSequence,
} from "../src/dna.js";

import { LEVELS } from "../src/levels.js";

test("dnaComplement pairs A-T and G-C", () => {
  assert.equal(dnaComplement("A"), "T");
  assert.equal(dnaComplement("T"), "A");
  assert.equal(dnaComplement("G"), "C");
  assert.equal(dnaComplement("C"), "G");
  assert.equal(dnaComplement("X"), null);
});

test("complementStrand builds the full complement", () => {
  assert.equal(complementStrand("ATGC"), "TACG");
  assert.equal(complementStrand("AAAA"), "TTTT");
});

test("transcribe converts DNA to mRNA", () => {
  assert.equal(transcribe("ATGC"), "UACG");
  assert.equal(transcribe("TTTA"), "AAAU");
});

test("codonToAminoAcid returns code, name and stop flag", () => {
  const met = codonToAminoAcid("AUG");
  assert.equal(met.code, "Met");
  assert.equal(met.name, "Methionine");
  assert.equal(met.stop, false);

  assert.equal(codonToAminoAcid("UAA").stop, true);
  assert.equal(codonToAminoAcid("UGA").stop, true);
  assert.equal(codonToAminoAcid("XXX"), null);
});

test("toCodons splits into frames of three", () => {
  assert.deepEqual(toCodons("AUGCCUAAA"), ["AUG", "CCU", "AAA"]);
  assert.deepEqual(toCodons("AUGC"), ["AUG"]);
});

test("mrnaToProtein translates and stops at a stop codon", () => {
  assert.deepEqual(mrnaToProtein("AUGCCUUAA"), ["Met", "Pro"]);
  assert.deepEqual(mrnaToProtein("AUGCCUGGG"), ["Met", "Pro", "Gly"]);
});

test("findMutations locates differing positions", () => {
  assert.deepEqual(findMutations("AAAA", "AACA"), [{ position: 3, from: "A", to: "C" }]);
  assert.deepEqual(findMutations("AAAA", "AAAA"), []);
});

test("randomSequence produces only valid bases", () => {
  const seq = randomSequence(50);
  assert.equal(seq.length, 50);
  assert.match(seq, /^[ATGC]+$/);
});

// Every level: generate a puzzle with a seeded rng and check that the
// correct answer passes while a wrong answer fails.
function seededRng(seed) {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
}

for (const level of LEVELS) {
  test(`level ${level.id}: correct answer passes, wrong answer fails`, () => {
    const puzzle = level.generate(seededRng(42));
    assert.equal(level.check(puzzle, puzzle.answer), true);

    const wrong =
      typeof puzzle.answer === "number" ? puzzle.answer + 1
      : Array.isArray(puzzle.answer) ? puzzle.answer.map(() => "XXX")
      : "ZZZZ";
    assert.equal(level.check(puzzle, wrong), false);
  });
}

test("translation puzzles never contain stop codons", () => {
  const level = LEVELS.find((l) => l.id === "translation");
  for (let seed = 1; seed <= 20; seed++) {
    const puzzle = level.generate(seededRng(seed));
    for (const codon of puzzle.codons) {
      assert.equal(codonToAminoAcid(codon).stop, false);
    }
  }
});

test("mutation puzzles always differ at exactly one position", () => {
  const level = LEVELS.find((l) => l.id === "mutation");
  for (let seed = 1; seed <= 20; seed++) {
    const puzzle = level.generate(seededRng(seed));
    assert.equal(findMutations(puzzle.original, puzzle.mutated).length, 1);
  }
});

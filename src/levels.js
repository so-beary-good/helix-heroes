// Level definitions for Helix Heroes. Each level generates a puzzle and
// validates the player's answer against the DNA logic in dna.js.

import {
  DNA_BASES,
  complementStrand,
  transcribe,
  toCodons,
  codonToAminoAcid,
  findMutations,
  randomSequence,
} from "./dna.js";

function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

// Level 1: build the complementary DNA strand, base by base.
function generatePairing(rng) {
  const sequence = randomSequence(6, DNA_BASES, rng);
  return {
    kind: "pairing",
    prompt: "Build the complementary DNA strand. Remember: A pairs with T, G pairs with C.",
    sequence,
    answer: complementStrand(sequence),
  };
}

function checkPairing(puzzle, input) {
  return input === puzzle.answer;
}

// Level 2: transcribe a DNA sequence into mRNA.
function generateTranscription(rng) {
  const sequence = randomSequence(9, DNA_BASES, rng);
  return {
    kind: "transcription",
    prompt: "Transcribe this DNA into mRNA. A becomes U, T becomes A, G becomes C, C becomes G.",
    sequence,
    answer: transcribe(sequence),
  };
}

function checkTranscription(puzzle, input) {
  return input.toUpperCase() === puzzle.answer;
}

// Level 3: translate each mRNA codon into its amino acid.
function generateTranslation(rng) {
  // Build an mRNA of 3 codons that contains no stop codon.
  let codons;
  do {
    codons = toCodons(randomSequence(9, ["A", "U", "G", "C"], rng));
  } while (codons.some((c) => codonToAminoAcid(c)?.stop));
  const mrna = codons.join("");
  const answer = codons.map((c) => codonToAminoAcid(c).code);
  return {
    kind: "translation",
    prompt: "Using the codon chart, what amino acid does each codon code for?",
    sequence: mrna,
    codons,
    answer,
  };
}

function checkTranslation(puzzle, input) {
  return JSON.stringify(input) === JSON.stringify(puzzle.answer);
}

// Level 4: spot the mutation between an original and a mutated sequence.
function generateMutation(rng) {
  const original = randomSequence(9, DNA_BASES, rng);
  const position = Math.floor(rng() * original.length);
  const bases = DNA_BASES.filter((b) => b !== original[position]);
  const mutated =
    original.slice(0, position) + pick(rng, bases) + original.slice(position + 1);
  return {
    kind: "mutation",
    prompt: "One base changed between the original and mutated DNA. Which position?",
    original,
    mutated,
    answer: findMutations(original, mutated)[0].position,
  };
}

function checkMutation(puzzle, input) {
  return Number(input) === puzzle.answer;
}

export const LEVELS = [
  { id: "pairing", title: "Base Pairing", generate: generatePairing, check: checkPairing },
  { id: "transcription", title: "Transcription", generate: generateTranscription, check: checkTranscription },
  { id: "translation", title: "Translation", generate: generateTranslation, check: checkTranslation },
  { id: "mutation", title: "Mutation Spotter", generate: generateMutation, check: checkMutation },
];

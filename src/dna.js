// DNA and RNA sequence logic for Helix Heroes.

export const DNA_BASES = ["A", "T", "G", "C"];
export const RNA_BASES = ["A", "U", "G", "C"];

// Complementary base pairing within DNA: A<->T, G<->C.
const DNA_COMPLEMENT = { A: "T", T: "A", G: "C", C: "G" };

// Transcription DNA -> mRNA: A->U, T->A, G->C, C->G.
const TRANSCRIPT = { A: "U", T: "A", G: "C", C: "G" };

export function dnaComplement(base) {
  return DNA_COMPLEMENT[base] ?? null;
}

export function complementStrand(sequence) {
  return [...sequence].map((b) => dnaComplement(b) ?? "?").join("");
}

export function transcribe(sequence) {
  return [...sequence].map((b) => TRANSCRIPT[b] ?? "?").join("");
}

// Standard genetic code: codon -> [code, name]. Stop codons have code "Stop".
export const CODON_TABLE = {
  UUU: ["Phe", "Phenylalanine"], UUC: ["Phe", "Phenylalanine"],
  UUA: ["Leu", "Leucine"], UUG: ["Leu", "Leucine"],
  CUU: ["Leu", "Leucine"], CUC: ["Leu", "Leucine"],
  CUA: ["Leu", "Leucine"], CUG: ["Leu", "Leucine"],
  AUU: ["Ile", "Isoleucine"], AUC: ["Ile", "Isoleucine"],
  AUA: ["Ile", "Isoleucine"], AUG: ["Met", "Methionine"],
  GUU: ["Val", "Valine"], GUC: ["Val", "Valine"],
  GUA: ["Val", "Valine"], GUG: ["Val", "Valine"],
  UCU: ["Ser", "Serine"], UCC: ["Ser", "Serine"],
  UCA: ["Ser", "Serine"], UCG: ["Ser", "Serine"],
  CCU: ["Pro", "Proline"], CCC: ["Pro", "Proline"],
  CCA: ["Pro", "Proline"], CCG: ["Pro", "Proline"],
  ACU: ["Thr", "Threonine"], ACC: ["Thr", "Threonine"],
  ACA: ["Thr", "Threonine"], ACG: ["Thr", "Threonine"],
  GCU: ["Ala", "Alanine"], GCC: ["Ala", "Alanine"],
  GCA: ["Ala", "Alanine"], GCG: ["Ala", "Alanine"],
  UAU: ["Tyr", "Tyrosine"], UAC: ["Tyr", "Tyrosine"],
  UAA: ["Stop", "Stop"], UAG: ["Stop", "Stop"],
  CAU: ["His", "Histidine"], CAC: ["His", "Histidine"],
  CAA: ["Gln", "Glutamine"], CAG: ["Gln", "Glutamine"],
  AAU: ["Asn", "Asparagine"], AAC: ["Asn", "Asparagine"],
  AAA: ["Lys", "Lysine"], AAG: ["Lys", "Lysine"],
  GAU: ["Asp", "Aspartate"], GAC: ["Asp", "Aspartate"],
  GAA: ["Glu", "Glutamate"], GAG: ["Glu", "Glutamate"],
  UGU: ["Cys", "Cysteine"], UGC: ["Cys", "Cysteine"],
  UGA: ["Stop", "Stop"], UGG: ["Trp", "Tryptophan"],
  CGU: ["Arg", "Arginine"], CGC: ["Arg", "Arginine"],
  CGA: ["Arg", "Arginine"], CGG: ["Arg", "Arginine"],
  AGU: ["Ser", "Serine"], AGC: ["Ser", "Serine"],
  AGA: ["Arg", "Arginine"], AGG: ["Arg", "Arginine"],
  GGU: ["Gly", "Glycine"], GGC: ["Gly", "Glycine"],
  GGA: ["Gly", "Glycine"], GGG: ["Gly", "Glycine"],
};

export function codonToAminoAcid(codon) {
  const entry = CODON_TABLE[codon];
  if (!entry) return null;
  return { code: entry[0], name: entry[1], stop: entry[0] === "Stop" };
}

// Split a sequence into consecutive codons (frames of 3).
export function toCodons(sequence) {
  const codons = [];
  for (let i = 0; i + 3 <= sequence.length; i += 3) {
    codons.push(sequence.slice(i, i + 3));
  }
  return codons;
}

// Translate an mRNA sequence into amino acid codes, stopping at a stop codon.
export function mrnaToProtein(sequence) {
  const protein = [];
  for (const codon of toCodons(sequence)) {
    const aa = codonToAminoAcid(codon);
    if (!aa || aa.stop) break;
    protein.push(aa.code);
  }
  return protein;
}

// Find positions where two equal-length sequences differ.
export function findMutations(a, b) {
  const mutations = [];
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) {
    if (a[i] !== b[i]) mutations.push({ position: i + 1, from: a[i] ?? "-", to: b[i] ?? "-" });
  }
  return mutations;
}

// Random sequence of given length from the given alphabet.
export function randomSequence(length, bases = DNA_BASES, rng = Math.random) {
  let out = "";
  for (let i = 0; i < length; i++) {
    out += bases[Math.floor(rng() * bases.length)];
  }
  return out;
}

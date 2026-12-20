# Helix Heroes

A browser game that teaches biology and DNA through four short levels.
Pick a cute DNA warrior (sword, spear or shield) to play as.

## Run

```bash
cd projects/helix-heroes
npx serve .          # or: python3 -m http.server 8080
```

Open the printed local URL in a browser.

## Levels

1. **Base Pairing** — build the complementary DNA strand (A pairs with T, G with C).
2. **Transcription** — convert a DNA sequence into mRNA (A→U, T→A, G→C, C→G).
3. **Translation** — use the codon chart to find the amino acid for each mRNA codon.
4. **Mutation Spotter** — find the single base position that changed between two sequences.

Correct answers score 100 points and advance to the next level; wrong answers
show the correct answer and let you retry the same level.

## Test

```bash
node --test test/
```

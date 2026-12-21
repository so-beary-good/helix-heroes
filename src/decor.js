// Decorative cartoon SVGs for the background: corgis and DNA strands.
// decorSvg("corgi" | "dna") returns an SVG string.

function corgiSvg() {
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Corgi">
  <polygon points="22,42 28,8 46,32" fill="#f59e0b"/>
  <polygon points="26,36 29,18 39,32" fill="#fda4af"/>
  <polygon points="78,42 72,8 54,32" fill="#f59e0b"/>
  <polygon points="74,36 71,18 61,32" fill="#fda4af"/>
  <ellipse cx="50" cy="56" rx="33" ry="29" fill="#f59e0b"/>
  <path d="M50 28 Q44 40 46 52 L54 52 Q56 40 50 28" fill="#fff7ed"/>
  <ellipse cx="50" cy="70" rx="19" ry="13" fill="#fff7ed"/>
  <circle cx="37" cy="52" r="4" fill="#0f2027"/>
  <circle cx="63" cy="52" r="4" fill="#0f2027"/>
  <circle cx="38.5" cy="50.5" r="1.3" fill="#ffffff"/>
  <circle cx="64.5" cy="50.5" r="1.3" fill="#ffffff"/>
  <circle cx="29" cy="63" r="4" fill="#fda4af" opacity="0.6"/>
  <circle cx="71" cy="63" r="4" fill="#fda4af" opacity="0.6"/>
  <ellipse cx="50" cy="65" rx="4.5" ry="3.5" fill="#0f2027"/>
  <path d="M42 72 Q50 80 58 72" fill="none" stroke="#0f2027" stroke-width="2" stroke-linecap="round"/>
  <ellipse cx="50" cy="79" rx="4" ry="5" fill="#fda4af"/>
</svg>`;
}

function dnaSvg() {
  return `<svg viewBox="0 0 60 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DNA strand cartoon">
  <path d="M20 8 C5 28 35 38 20 58 C5 78 35 88 20 96" fill="none" stroke="#6ee7b7" stroke-width="5" stroke-linecap="round"/>
  <path d="M40 8 C55 28 25 38 40 58 C55 78 25 88 40 96" fill="none" stroke="#93c5fd" stroke-width="5" stroke-linecap="round"/>
  <line x1="14" y1="24" x2="46" y2="24" stroke="#fcd34d" stroke-width="3.5" stroke-linecap="round"/>
  <line x1="22" y1="48" x2="38" y2="48" stroke="#fca5a5" stroke-width="3.5" stroke-linecap="round"/>
  <line x1="14" y1="72" x2="46" y2="72" stroke="#6ee7b7" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="26" cy="34" r="2.2" fill="#0f2027"/>
  <circle cx="34" cy="34" r="2.2" fill="#0f2027"/>
  <path d="M26 40 Q30 44 34 40" fill="none" stroke="#0f2027" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;
}

export function decorSvg(kind) {
  if (kind === "corgi") return corgiSvg();
  if (kind === "dna") return dnaSvg();
  throw new Error(`Unknown decor: ${kind}`);
}

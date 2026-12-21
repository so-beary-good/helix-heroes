// Cute DNA strand warriors, rendered as inline SVG strings.
// dnaWarriorSvg("sword" | "spear" | "shield") returns an SVG string.

const STRAND_LEFT = "#6ee7b7";
const STRAND_RIGHT = "#93c5fd";
const INK = "#0f2027";
const ARM = "#e8f0f2";

function weaponSvg(weapon) {
  const arm = (d) =>
    `<path d="${d}" stroke="${ARM}" stroke-width="4" stroke-linecap="round"/>`;
  if (weapon === "sword") {
    return (
      arm("M74 62 L94 66") +
      `<polygon points="96,20 104,20 104,56 100,64 96,56" fill="${ARM}" stroke="#94a3b8" stroke-width="1.5"/>` +
      `<line x1="100" y1="26" x2="100" y2="54" stroke="#94a3b8" stroke-width="1.5"/>` +
      `<rect x="90" y="56" width="20" height="5" rx="2" fill="#fcd34d"/>` +
      `<rect x="96" y="61" width="8" height="12" rx="3" fill="#b45309"/>` +
      `<circle cx="100" cy="76" r="3" fill="#fcd34d"/>`
    );
  }
  if (weapon === "spear") {
    return (
      arm("M74 62 L96 62") +
      `<line x1="100" y1="20" x2="100" y2="100" stroke="#b45309" stroke-width="5" stroke-linecap="round"/>` +
      `<polygon points="100,6 107,22 93,22" fill="${ARM}" stroke="#94a3b8" stroke-width="1.5"/>`
    );
  }
  if (weapon === "shield") {
    return (
      arm("M74 62 L88 60") +
      `<path d="M88 38 Q100 30 112 38 L112 60 Q112 82 100 92 Q88 82 88 60 Z" fill="#3b82f6" stroke="${ARM}" stroke-width="2"/>` +
      `<circle cx="100" cy="58" r="7" fill="#fcd34d"/>`
    );
  }
  throw new Error(`Unknown weapon: ${weapon}`);
}

export function dnaWarriorSvg(weapon) {
  const parts = [
    // Helix strands.
    `<path d="M45 18 C30 36 60 46 45 64 C30 82 60 92 45 108" fill="none" stroke="${STRAND_LEFT}" stroke-width="6" stroke-linecap="round"/>`,
    `<path d="M75 18 C90 36 60 46 75 64 C90 82 60 92 75 108" fill="none" stroke="${STRAND_RIGHT}" stroke-width="6" stroke-linecap="round"/>`,
    // Base-pair rungs.
    `<line x1="40" y1="30" x2="80" y2="30" stroke="#fca5a5" stroke-width="4" stroke-linecap="round"/>`,
    `<line x1="47" y1="62" x2="73" y2="62" stroke="#fcd34d" stroke-width="4" stroke-linecap="round"/>`,
    `<line x1="40" y1="80" x2="80" y2="80" stroke="#6ee7b7" stroke-width="4" stroke-linecap="round"/>`,
    `<line x1="47" y1="98" x2="73" y2="98" stroke="#93c5fd" stroke-width="4" stroke-linecap="round"/>`,
    // Left arm.
    `<path d="M46 64 L32 72" stroke="${ARM}" stroke-width="4" stroke-linecap="round"/>`,
    // Head and face.
    `<circle cx="60" cy="40" r="16" fill="#fff1e6"/>`,
    `<circle cx="54" cy="38" r="2.5" fill="${INK}"/>`,
    `<circle cx="66" cy="38" r="2.5" fill="${INK}"/>`,
    `<path d="M54 46 Q60 52 66 46" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`,
    `<circle cx="48" cy="45" r="3" fill="#fca5a5" opacity="0.7"/>`,
    `<circle cx="72" cy="45" r="3" fill="#fca5a5" opacity="0.7"/>`,
    // Weapon and right arm.
    weaponSvg(weapon),
  ];
  return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cute DNA strand warrior with ${weapon}">${parts.join("")}</svg>`;
}

// Floating background layer: corgis and DNA cartoons drifting gently.
// Animation lives in style.css; positions and timing are set here.

import { decorSvg } from "./decor.js";

const ITEMS = [
  { kind: "corgi", left: "6%", top: "12%", width: 84, duration: 9, delay: 0 },
  { kind: "corgi", left: "86%", top: "55%", width: 64, duration: 7, delay: -3 },
  { kind: "corgi", left: "12%", top: "78%", width: 54, duration: 11, delay: -6 },
  { kind: "dna", left: "80%", top: "10%", width: 44, duration: 8, delay: -2 },
  { kind: "dna", left: "45%", top: "82%", width: 38, duration: 10, delay: -5 },
  { kind: "dna", left: "70%", top: "35%", width: 34, duration: 6.5, delay: -1 },
  { kind: "dna", left: "25%", top: "40%", width: 30, duration: 9.5, delay: -4 },
];

export function mountBackground() {
  const layer = document.createElement("div");
  layer.className = "bg-layer";
  for (const item of ITEMS) {
    const node = document.createElement("div");
    node.className = "bg-item";
    node.style.left = item.left;
    node.style.top = item.top;
    node.style.width = `${item.width}px`;
    node.style.animationDuration = `${item.duration}s`;
    node.style.animationDelay = `${item.delay}s`;
    node.innerHTML = decorSvg(item.kind);
    layer.append(node);
  }
  document.body.prepend(layer);
}

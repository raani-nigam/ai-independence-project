export const NETWORK_COLOR_MAP = {
  ai: "#c0392b",
  safety: "#2980b9",
  think: "#27ae60",
  individual: "#8e44ad",
  gov: "#7f8c8d",
};

export const NETWORK_TYPE_BASE_R = { ai: 28, safety: 24, think: 20, individual: 17, gov: 19 };

export function fitNetworkRadius(label, type) {
  const base = NETWORK_TYPE_BASE_R[type] || 18;
  const words = label.split(" ");
  const longest = Math.max(...words.map((w) => w.length));
  const lenBoost = Math.max(0, label.length - 8) * 0.9;
  const wordBoost = words.length > 1 ? 4 : 0;
  const wideBoost = longest > 8 ? (longest - 8) * 0.8 : 0;
  return Math.min(42, Math.max(base, base + lenBoost + wordBoost + wideBoost));
}

export const NETWORK_NODES = [
  { id: 0, label: "OpenAI", type: "ai" },
  { id: 1, label: "Anthropic", type: "ai" },
  { id: 2, label: "Google DeepMind", type: "ai" },
  { id: 3, label: "Microsoft", type: "ai" },
  { id: 4, label: "Alignment Forum", type: "safety" },
  { id: 5, label: "MIRI", type: "safety" },
  { id: 6, label: "Redwood Research", type: "safety" },
  { id: 7, label: "Center for AI Safety", type: "safety" },
  { id: 8, label: "GovAI", type: "think" },
  { id: 9, label: "CSET", type: "think" },
  { id: 10, label: "AI Now Institute", type: "think" },
  { id: 11, label: "Sam Altman", type: "individual" },
  { id: 12, label: "Nick Bostrom", type: "individual" },
  { id: 13, label: "EU AI Office", type: "gov" },
  { id: 14, label: "UK AISI", type: "gov" },
  { id: 15, label: "FLI", type: "safety" },
  { id: 16, label: "ARC Evals", type: "safety" },
].map((n) => ({ ...n, r: fitNetworkRadius(n.label, n.type) }));

export const NETWORK_EDGES = [
  { a: 0, b: 4, w: 3, label: "funds" },
  { a: 0, b: 5, w: 2.5, label: "funds" },
  { a: 0, b: 16, w: 3, label: "funds" },
  { a: 1, b: 7, w: 3, label: "funds" },
  { a: 1, b: 6, w: 2.5, label: "funds" },
  { a: 2, b: 8, w: 3, label: "funds" },
  { a: 3, b: 10, w: 2, label: "funds" },
  { a: 0, b: 15, w: 1.5, label: "funds" },
  { a: 4, b: 8, w: 1.5, label: "collab" },
  { a: 7, b: 13, w: 2, label: "advises" },
  { a: 8, b: 14, w: 2, label: "advises" },
  { a: 9, b: 13, w: 1.5, label: "advises" },
  { a: 11, b: 0, w: 2, label: "board" },
  { a: 12, b: 8, w: 1.5, label: "board" },
  { a: 12, b: 15, w: 1.5, label: "founded" },
  { a: 5, b: 4, w: 1, label: "collab" },
  { a: 6, b: 16, w: 1.5, label: "collab" },
  { a: 0, b: 1, w: 1, label: "spinout" },
  { a: 14, b: 13, w: 1, label: "coord" },
];

export const NETWORK_LEGEND = [
  { color: "#c0392b", label: "AI Company" },
  { color: "#2980b9", label: "Safety Org" },
  { color: "#27ae60", label: "Think Tank" },
  { color: "#8e44ad", label: "Individual / Board" },
  { color: "#7f8c8d", label: "Gov / Regulator" },
];

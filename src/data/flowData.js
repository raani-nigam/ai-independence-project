export const FLOW_COLORS = {
  company: { fill: "#fde8e6", stroke: "#c0392b", text: "#7b241c" },
  fund: { fill: "#fdebd0", stroke: "#e67e22", text: "#935116" },
  org: { fill: "#d5f5e3", stroke: "#27ae60", text: "#1e5631" },
  outcome: { fill: "#e8e0f0", stroke: "#6c3483", text: "#4a235a" },
};

export const FLOW_TYPE_LABELS = {
  company: "AI company (funder)",
  fund: "Intermediary fund",
  org: "Safety org (funded)",
  outcome: "Policy outcome",
};

export const FLOW_NODES = [
  { id: "openai", label: "OpenAI", type: "company", x: 0.12, y: 0.14, info: "Founded 2015 as a nonprofit, later converted to capped-profit. Receives billions from Microsoft and funds multiple safety orgs while racing to deploy frontier models.", amount: "$13B+ from Microsoft" },
  { id: "google", label: "Google DeepMind", type: "company", x: 0.35, y: 0.09, info: "Merged Google Brain and DeepMind in 2023. Co-founded the Frontier Model Forum and publishes safety research while competing with OpenAI and Anthropic.", amount: "Alphabet revenue ~$280B (2023)" },
  { id: "anthropic", label: "Anthropic", type: "company", x: 0.62, y: 0.09, info: "Founded by ex-OpenAI researchers citing safety concerns. Raised billions from Amazon and Google while marketing itself as the safety-focused lab.", amount: "$7.3B+ raised (2024)" },
  { id: "microsoft", label: "Microsoft", type: "company", x: 0.86, y: 0.14, info: "Invested $13B in OpenAI and integrates models across Azure, Office, and Bing. Co-founded the Frontier Model Forum as one of the largest AI deployers.", amount: "$13B invested in OpenAI" },
  { id: "fmf", label: "Frontier Model Forum", type: "fund", x: 0.36, y: 0.4, info: "Industry body co-founded by major AI labs in 2023. Runs a $10M+ AI Safety Fund granting money to external researchers — while members are also the regulated parties.", amount: "$10M+ AI Safety Fund (2023)" },
  { id: "openphil", label: "Open Philanthropy", type: "fund", x: 0.72, y: 0.38, info: "Founded by Dustin Moskovitz and Cari Tuna. Among the largest AI safety funders, aligned with effective altruism and long-termist risk framing that shapes policy debate.", amount: "~$46M on AI safety (2023)" },
  { id: "cais", label: "Center for AI Safety", type: "org", x: 0.14, y: 0.65, info: "Known for the 2023 extinction-risk letter co-signed by executives from OpenAI, Google DeepMind, and Anthropic — the same companies in the funding chain above.", amount: "Funded via Open Philanthropy & FMF" },
  { id: "miri", label: "MIRI", type: "org", x: 0.36, y: 0.68, info: "Machine Intelligence Research Institute — early alignment research org operating within the same EA donor network as frontier labs.", amount: "~$5M/yr, EA-aligned donors" },
  { id: "arc", label: "ARC / METR", type: "org", x: 0.57, y: 0.68, info: "Conducts dangerous-capabilities evaluations of frontier models for companies embedded in their funding ecosystem. Merged into METR in 2023.", amount: "Funded by Open Philanthropy" },
  { id: "fhi", label: "FHI (Oxford)", type: "org", x: 0.78, y: 0.65, info: "Future of Humanity Institute pioneered long-termist AI risk framing that shapes regulation. Closed in 2024, but its legacy drives ongoing policy debates.", amount: "Closed 2024 · was EA-funded" },
  { id: "policy", label: "Policy & regulation", type: "outcome", x: 0.27, y: 0.9, info: "AI safety orgs shaped the EU AI Act and the 2023 US Executive Order. The legal definition of frontier model was influenced by the labs it now regulates.", amount: "EU AI Act · US EO on AI (2023)" },
  { id: "narrative", label: "Public narrative", type: "outcome", x: 0.68, y: 0.9, info: "Media coverage of AI risk heavily cites researchers from funded orgs, shaping which harms get regulated and which get deprioritized.", amount: "Media · conferences · credibility" },
];

export const FLOW_EDGES = [
  { from: "openai", to: "fmf", label: "co-founded" },
  { from: "google", to: "fmf", label: "co-founded" },
  { from: "anthropic", to: "fmf", label: "co-founded" },
  { from: "microsoft", to: "fmf", label: "co-founded" },
  { from: "fmf", to: "cais", label: "grants" },
  { from: "fmf", to: "arc", label: "grants" },
  { from: "openphil", to: "cais", label: "major funder" },
  { from: "openphil", to: "miri", label: "major funder" },
  { from: "openphil", to: "arc", label: "major funder" },
  { from: "openphil", to: "fhi", label: "major funder" },
  { from: "anthropic", to: "openphil", label: "Moskovitz network" },
  { from: "cais", to: "policy", label: "shapes" },
  { from: "miri", to: "narrative", label: "shapes" },
  { from: "arc", to: "policy", label: "evaluations" },
  { from: "fhi", to: "narrative", label: "framing" },
  { from: "fmf", to: "policy", label: "lobbies" },
];

export const FLOW_LEGEND = [
  { fill: "#fde8e6", stroke: "#c0392b", label: "AI companies (funders)" },
  { fill: "#fdebd0", stroke: "#e67e22", label: "Intermediary funds" },
  { fill: "#d5f5e3", stroke: "#27ae60", label: "Safety orgs (funded)" },
  { fill: "#e8e0f0", stroke: "#6c3483", label: "Policy outcomes" },
];

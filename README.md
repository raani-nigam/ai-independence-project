# Is AI Research Really Independent?

Interactive data project on AI safety funding and research independence.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  App.jsx                 # Page layout
  components/
    Hero.jsx              # Landing section
    Section.jsx           # Reusable figure wrapper
    VizWrap.jsx           # Chart container + labels
    TreemapSection.jsx    # Fig. 01
    TreemapViz.jsx
    TimelineSection.jsx   # Fig. 02
    NetworkSection.jsx    # Fig. 03
    NetworkViz.jsx
    FundingFlowSection.jsx # Fig. 04
    FundingFlowViz.jsx
    FindingsSection.jsx   # Fig. 05
    Footer.jsx
  data/                   # Static datasets
  utils/squarify.js       # Treemap layout helper
```

The original single-file version remains at `../ai_independence_project.html`.

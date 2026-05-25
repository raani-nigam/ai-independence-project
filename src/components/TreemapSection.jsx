import Section from "./Section";
import VizWrap from "./VizWrap";
import TreemapViz from "./TreemapViz";

export default function TreemapSection() {
  return (
    <Section
      fig="Fig. 01"
      title="Where the money comes from"
      intro="Each rectangle represents a research organization. Size encodes total funding received; color encodes primary funding source. Orgs funded by the same company share the same hue. Hover to inspect."
    >
      <VizWrap
        labelLeft="Funding distribution by organization — 2020–2024"
        labelRight="$ millions received"
      >
        <TreemapViz />
      </VizWrap>
    </Section>
  );
}

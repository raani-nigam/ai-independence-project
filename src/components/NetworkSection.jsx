import Section from "./Section";
import VizWrap from "./VizWrap";
import NetworkViz from "./NetworkViz";
import { NETWORK_LEGEND } from "../data/networkData";

export default function NetworkSection() {
  return (
    <Section
      fig="Fig. 03"
      title="The funding network"
      intro="Each node is an organization or individual. Edges show funding flows or board overlaps. Color encodes role: AI companies in red, safety orgs in blue, think tanks in green, individuals in gray. Drag to explore."
    >
      <VizWrap
        labelLeft="Relational network — funding flows and board connections"
        labelRight="Drag nodes to rearrange"
      >
        <NetworkViz />
        <div className="net-legend">
          {NETWORK_LEGEND.map((item) => (
            <span key={item.label}>
              <span className="legend-dot" style={{ background: item.color }} />
              {item.label}
            </span>
          ))}
        </div>
      </VizWrap>
    </Section>
  );
}

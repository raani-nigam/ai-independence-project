import Section from "./Section";
import VizWrap from "./VizWrap";
import FundingFlowViz from "./FundingFlowViz";

export default function FundingFlowSection() {
  return (
    <Section
      fig="Fig. 04"
      title="Who funds AI safety?"
      intro="The companies building frontier AI also fund the intermediaries and research orgs that define what “safe” means and the policy outcomes those definitions reach. Click any node to see its role, funding, and connections."
    >
      <VizWrap
        className="flow-viz-wrap"
        labelLeft="Funding flow — companies → funds → orgs → outcomes"
        labelRight="click any node to explore"
      >
        <FundingFlowViz />
      </VizWrap>
    </Section>
  );
}

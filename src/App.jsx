import Hero from "./components/Hero";
import TreemapSection from "./components/TreemapSection";
import TimelineSection from "./components/TimelineSection";
import NetworkSection from "./components/NetworkSection";
import FundingFlowSection from "./components/FundingFlowSection";
import FindingsSection from "./components/FindingsSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Hero />
      <TreemapSection />
      <TimelineSection />
      <NetworkSection />
      <FundingFlowSection />
      <FindingsSection />
      <Footer />
    </>
  );
}

import Section from "./Section";
import { FINDINGS } from "../data/findingsData";

export default function FindingsSection() {
  return (
    <Section
      fig="Fig. 05"
      title="Key findings"
      intro="Three structural patterns emerge from the data. Taken together, they describe a system in which the companies being evaluated effectively control the terms of their own evaluation."
    >
      <div className="findings-grid">
        {FINDINGS.map((f) => (
          <div key={f.num} className="finding-card">
            <div className="finding-num">{f.num}</div>
            <div className="finding-title">{f.title}</div>
            <div className="finding-body">{f.body}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}

import Section from "./Section";
import VizWrap from "./VizWrap";
import { TIMELINE_AXIS, TIMELINE_EVENTS } from "../data/timelineData";

export default function TimelineSection() {
  return (
    <Section
      fig="Fig. 02"
      title="How the narrative was built"
      intro='Key moments in which AI companies, through funded intermediaries, shaped the public definition of "AI safety" and the regulatory frameworks that followed.'
    >
      <VizWrap labelLeft="Chronological events — 2015 to present">
        <div className="timeline">
          <div className="tl-axis">
            {TIMELINE_AXIS.map((y) => (
              <span key={y}>{y}</span>
            ))}
          </div>
          <div className="tl-events">
            {TIMELINE_EVENTS.map((ev) => (
              <div key={ev.year + ev.title} className="tl-row">
                <div className="tl-year">{ev.year}</div>
                <div className="tl-content">
                  <div className="tl-title">{ev.title}</div>
                  <div className="tl-body">{ev.body}</div>
                  <span className={`tl-tag tag-${ev.tag}`}>{ev.tagLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </VizWrap>
    </Section>
  );
}

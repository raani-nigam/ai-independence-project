import { FIGURE_NAV, HERO_STATS } from "../data/heroData";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-body">
        <div className="hero-left">
          <p className="hero-eyebrow">Investigative Data Project</p>
          <h1>
            Is AI Research Really <em>Independent?</em>
          </h1>
        </div>
        <div className="hero-right">
          <p className="hero-deck">
            The &quot;AI safety&quot; consensus is presented as independent expert opinion. But the
            experts, think tanks, and research orgs driving that narrative are funded by the same
            companies who benefit from defining safety on their own terms.
          </p>
          <p className="hero-deck">
            The orgs that publicly define what &quot;AI safety&quot; means and lobby for regulation
            are financially dependent on the same companies whose products they&apos;re evaluating.
            That funding relationship is almost never shown in mainstream coverage.
          </p>
          <div className="hero-stat-row">
            {HERO_STATS.map((s) => (
              <div key={s.label} className="hero-stat">
                <span className="stat-num">{s.num}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="hero-footer">
        {FIGURE_NAV.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </section>
  );
}

export default function Section({ fig, title, intro, children, className = "" }) {
  return (
    <section className={className}>
      <div className="section-header">
        <span className="section-num">{fig}</span>
        <h2>{title}</h2>
      </div>
      <div className="section-body">
        {intro && <p className="section-intro">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { TREEMAP_DATA, TREEMAP_H, TREEMAP_W } from "../data/treemapData";
import { squarify } from "../utils/squarify";

export default function TreemapViz() {
  const svgRef = useRef(null);
  const hostRef = useRef(null);
  const [tip, setTip] = useState(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const sorted = [...TREEMAP_DATA].sort((a, b) => b.value - a.value);
    const rects = squarify(sorted, 0, 0, TREEMAP_W, TREEMAP_H);

    rects.forEach((r) => {
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      rect.setAttribute("x", r.x + 1);
      rect.setAttribute("y", r.y + 1);
      rect.setAttribute("width", r.w - 2);
      rect.setAttribute("height", r.h - 2);
      rect.setAttribute("fill", r.light);
      rect.setAttribute("stroke", r.color);
      rect.setAttribute("stroke-width", "1.5");
      rect.setAttribute("rx", "2");
      rect.style.cursor = "pointer";

      const pad = 10;
      const fontSize = Math.min(16, Math.max(11, r.w / 8));
      const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
      label.setAttribute("x", r.x + pad);
      label.setAttribute("y", r.y + pad + fontSize);
      label.setAttribute("font-family", "Georgia, Times, serif");
      label.setAttribute("font-size", fontSize);
      label.setAttribute("font-weight", "500");
      label.setAttribute("fill", r.color);
      label.setAttribute("pointer-events", "none");
      label.textContent = r.w > 80 ? r.name : r.name.split(" ")[0];

      const valLabel = document.createElementNS("http://www.w3.org/2000/svg", "text");
      valLabel.setAttribute("x", r.x + pad);
      valLabel.setAttribute("y", r.y + r.h - 10);
      valLabel.setAttribute("font-family", "Georgia, Times, serif");
      valLabel.setAttribute("font-size", "12");
      valLabel.setAttribute("fill", r.color);
      valLabel.setAttribute("opacity", "0.8");
      valLabel.setAttribute("pointer-events", "none");
      valLabel.textContent = r.h > 50 ? `$${r.value}M` : "";

      const onMove = (e) => {
        setTip({ r, clientX: e.clientX, clientY: e.clientY });
      };
      const onLeave = () => setTip(null);

      rect.addEventListener("mouseenter", onMove);
      rect.addEventListener("mousemove", onMove);
      rect.addEventListener("mouseleave", onLeave);

      g.appendChild(rect);
      g.appendChild(label);
      g.appendChild(valLabel);
      svg.appendChild(g);
    });
  }, []);

  let tipStyle = {};
  if (tip && hostRef.current) {
    const hostRect = hostRef.current.getBoundingClientRect();
    const tipW = 280;
    const tipH = 100;
    let left = tip.clientX - hostRect.left + 12;
    let top = tip.clientY - hostRect.top - tipH - 10;
    if (left + tipW > hostRect.width - 8) left = hostRect.width - tipW - 8;
    if (left < 8) left = 8;
    if (top < 8) top = tip.clientY - hostRect.top + 16;
    tipStyle = { left, top, visibility: "visible" };
  }

  return (
    <div className="treemap-host" ref={hostRef}>
      <svg
        ref={svgRef}
        className="treemap-svg"
        viewBox={`0 0 ${TREEMAP_W} ${TREEMAP_H}`}
        xmlns="http://www.w3.org/2000/svg"
      />
      {tip && (
        <div
          className="treemap-tip visible"
          role="tooltip"
          style={tipStyle}
        >
          <strong>{tip.r.name}</strong>
          <span className="tip-meta">
            {tip.r.funder} · ${tip.r.value}M
          </span>
          <p className="tip-bio">{tip.r.bio}</p>
        </div>
      )}
    </div>
  );
}

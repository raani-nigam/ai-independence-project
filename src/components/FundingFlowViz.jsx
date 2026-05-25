import { useEffect, useRef, useState } from "react";
import {
  FLOW_COLORS,
  FLOW_EDGES,
  FLOW_LEGEND,
  FLOW_NODES,
  FLOW_TYPE_LABELS,
} from "../data/flowData";

function getR(n) {
  return n.type === "fund" ? 50 : n.type === "outcome" ? 42 : 36;
}

export default function FundingFlowViz() {
  const canvasRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const hoveredRef = useRef(null);

  useEffect(() => {
    hoveredRef.current = hoveredId;
  }, [hoveredId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const nodes = FLOW_NODES;
    const edges = FLOW_EDGES;
    let W = 0;
    let H = 0;
    let dpr = 1;
    let rafId = 0;

    const resize = () => {
      const box = canvas.parentElement.getBoundingClientRect();
      dpr = window.devicePixelRatio || 1;
      W = box.width;
      H = box.height;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const getPos = (n) => ({ x: n.x * W, y: n.y * H });

    const drawEdge = (e, highlight) => {
      const a = nodes.find((n) => n.id === e.from);
      const b = nodes.find((n) => n.id === e.to);
      if (!a || !b) return;
      const pa = getPos(a);
      const pb = getPos(b);
      const ra = getR(a);
      const rb = getR(b);
      const dx = pb.x - pa.x;
      const dy = pb.y - pa.y;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;
      const ux = dx / dist;
      const uy = dy / dist;
      const sx = pa.x + ux * ra;
      const sy = pa.y + uy * ra;
      const ex = pb.x - ux * (rb + 10);
      const ey = pb.y - uy * (rb + 10);

      ctx.save();
      ctx.globalAlpha = highlight ? 0.85 : 0.35;
      ctx.strokeStyle = highlight ? "#555" : "#bbb";
      ctx.lineWidth = highlight ? 1.5 : 1;
      ctx.setLineDash(highlight ? [] : [5, 5]);
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      const angle = Math.atan2(ey - sy, ex - sx);
      ctx.setLineDash([]);
      ctx.fillStyle = highlight ? "#555" : "#ccc";
      ctx.beginPath();
      ctx.moveTo(ex, ey);
      ctx.lineTo(ex - 8 * Math.cos(angle - 0.4), ey - 8 * Math.sin(angle - 0.4));
      ctx.lineTo(ex - 8 * Math.cos(angle + 0.4), ey - 8 * Math.sin(angle + 0.4));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawNode = (n, hovered) => {
      const { x, y } = getPos(n);
      const r = getR(n);
      const c = FLOW_COLORS[n.type];
      ctx.save();
      if (hovered) {
        ctx.shadowColor = "rgba(0,0,0,0.15)";
        ctx.shadowBlur = 12;
      }
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = c.fill;
      ctx.fill();
      ctx.strokeStyle = c.stroke;
      ctx.lineWidth = hovered ? 2.5 : 1.5;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = c.text;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `${hovered ? "bold " : ""}13px Georgia, Times, serif`;
      const words = n.label.split(" ");
      const lh = 15;
      if (words.length <= 2) {
        if (words.length === 1) ctx.fillText(n.label, x, y);
        else {
          ctx.fillText(words[0], x, y - lh / 2);
          ctx.fillText(words[1], x, y + lh / 2);
        }
      } else {
        const mid = Math.ceil(words.length / 2);
        ctx.fillText(words.slice(0, mid).join(" "), x, y - lh / 2);
        ctx.fillText(words.slice(mid).join(" "), x, y + lh / 2);
      }
      ctx.restore();
    };

    const hitTest = (mx, my) => {
      for (let i = nodes.length - 1; i >= 0; i--) {
        const n = nodes[i];
        const { x, y } = getPos(n);
        const r = getR(n) + 8;
        if ((mx - x) ** 2 + (my - y) ** 2 < r * r) return n;
      }
      return null;
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, W, H);
      ctx.save();
      ctx.strokeStyle = "#eee";
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 60) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 0; y < H; y += 60) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      ctx.restore();

      const hovered = hoveredRef.current;
      edges.forEach((e) => {
        const connected =
          hovered && (e.from === hovered || e.to === hovered);
        drawEdge(e, connected);
      });
      nodes.forEach((n) => drawNode(n, n.id === hovered));
      rafId = requestAnimationFrame(draw);
    };

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const n = hitTest(e.clientX - rect.left, e.clientY - rect.top);
      setHoveredId(n ? n.id : null);
      canvas.style.cursor = n ? "pointer" : "default";
    };

    const onClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      const n = hitTest(e.clientX - rect.left, e.clientY - rect.top);
      setSelected(n || null);
    };

    const startDraw = () => {
      resize();
      if (W > 0 && H > 0 && !rafId) draw();
    };

    startDraw();
    const ro = new ResizeObserver(startDraw);
    ro.observe(canvas.parentElement);
    window.addEventListener("resize", startDraw);
    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      ro.disconnect();
      window.removeEventListener("resize", startDraw);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("click", onClick);
    };
  }, []);

  const connections = selected
    ? FLOW_EDGES.filter((e) => e.from === selected.id || e.to === selected.id)
    : [];

  const panelColors = selected ? FLOW_COLORS[selected.type] : null;

  return (
    <div className="flow-viz">
      <canvas ref={canvasRef} className="flow-canvas" />
      <div className="flow-ui">
        <div className="flow-legend">
          {FLOW_LEGEND.map((item) => (
            <span key={item.label} className="flow-legend-item">
              <span
                className="flow-legend-dot"
                style={{ background: item.fill, borderColor: item.stroke }}
              />
              {item.label}
            </span>
          ))}
        </div>
        <p className={`flow-hint ${selected ? "shifted" : ""}`}>
          click any node to explore →
        </p>
        <aside
          className={`flow-panel ${selected ? "open" : ""}`}
          aria-hidden={!selected}
        >
          <button
            type="button"
            className="flow-panel-close"
            aria-label="Close panel"
            onClick={() => setSelected(null)}
          >
            ✕
          </button>
          {selected && panelColors && (
            <>
              <div className="flow-panel-tag">Node details</div>
              <div className="flow-panel-name">{selected.label}</div>
              <div
                className="flow-panel-type"
                style={{
                  background: panelColors.fill,
                  color: panelColors.text,
                  borderColor: panelColors.stroke,
                }}
              >
                {FLOW_TYPE_LABELS[selected.type]}
              </div>
              <p className="flow-panel-desc">{selected.info}</p>
              <div className="flow-panel-amount">
                <span>Funding / role</span>
                <span>{selected.amount}</span>
              </div>
              <div className="flow-panel-connections">
                <h4>Connections</h4>
                {connections.length === 0 ? (
                  <div className="flow-conn-item">No direct links</div>
                ) : (
                  connections.map((e) => {
                    const other =
                      e.from === selected.id
                        ? FLOW_NODES.find((x) => x.id === e.to)
                        : FLOW_NODES.find((x) => x.id === e.from);
                    const dir = e.from === selected.id ? "→" : "←";
                    return (
                      <div key={`${e.from}-${e.to}`} className="flow-conn-item">
                        <span className="flow-conn-arrow">{dir}</span>
                        <span>{other?.label}</span>
                        <span className="flow-conn-label">{e.label}</span>
                      </div>
                    );
                  })
                )}
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}

import { useEffect, useRef } from "react";
import {
  NETWORK_COLOR_MAP,
  NETWORK_EDGES,
  NETWORK_NODES,
} from "../data/networkData";

const TYPE_ANGLES = {
  ai: -Math.PI / 2,
  safety: Math.PI * 0.1,
  think: Math.PI * 0.55,
  individual: Math.PI * 0.95,
  gov: Math.PI * 1.35,
};

function drawNodeLabel(ctx, n) {
  const words = n.label.split(" ");
  const lineH = Math.max(11, Math.min(13, n.r * 0.4));
  ctx.font = `${lineH}px Georgia, Times, serif`;
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const drawLine = (text, y) => {
    let t = text;
    const maxW = n.r * 1.6;
    while (t.length > 3 && ctx.measureText(t).width > maxW) t = t.slice(0, -1);
    if (t.length < text.length) t = t.slice(0, -1) + "…";
    ctx.fillText(t, n.x, y);
  };

  if (words.length === 1) drawLine(n.label, n.y);
  else if (words.length === 2) {
    drawLine(words[0], n.y - lineH * 0.55);
    drawLine(words[1], n.y + lineH * 0.55);
  } else {
    const mid = Math.ceil(words.length / 2);
    drawLine(words.slice(0, mid).join(" "), n.y - lineH * 0.6);
    drawLine(words.slice(mid).join(" "), n.y + lineH * 0.6);
  }
}

function edgeEndpoints(a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const d = Math.sqrt(dx * dx + dy * dy) || 1;
  const ux = dx / d;
  const uy = dy / d;
  return {
    x1: a.x + ux * a.r,
    y1: a.y + uy * a.r,
    x2: b.x - ux * b.r,
    y2: b.y - uy * b.r,
  };
}

export default function NetworkViz() {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    const ctx = canvas.getContext("2d");
    const nodes = NETWORK_NODES.map((n) => ({ ...n, x: 0, y: 0, vx: 0, vy: 0 }));
    const edges = NETWORK_EDGES;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let drag = null;
    let tick = 0;
    let rafId = 0;
    let active = true;

    const clamp = (n) => {
      const pad = 8;
      n.x = Math.max(n.r + pad, Math.min(width - n.r - pad, n.x));
      n.y = Math.max(n.r + pad, Math.min(height - n.r - pad, n.y));
    };

    const measure = () => {
      const rect = host.getBoundingClientRect();
      width = Math.floor(rect.width);
      height = Math.floor(rect.height);
      return width > 0 && height > 0;
    };

    const resize = () => {
      if (!measure()) return false;
      dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes.forEach(clamp);
      return true;
    };

    const initPositions = () => {
      const cx = width / 2;
      const cy = height / 2;
      const spread = Math.min(width, height) * 0.36;
      const byType = {};

      nodes.forEach((n) => {
        if (!byType[n.type]) byType[n.type] = [];
        byType[n.type].push(n);
      });

      Object.entries(byType).forEach(([type, group]) => {
        const base = TYPE_ANGLES[type] ?? 0;
        group.forEach((n, i) => {
          const angle = base + ((i - (group.length - 1) / 2) * 0.35);
          const jitter = (n.id % 5) * 0.04;
          n.x = cx + Math.cos(angle + jitter) * spread;
          n.y = cy + Math.sin(angle + jitter) * spread * 0.82;
          n.vx = 0;
          n.vy = 0;
          clamp(n);
        });
      });
    };

    const force = () => {
      nodes.forEach((a) => {
        nodes.forEach((b) => {
          if (a.id >= b.id) return;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.max(Math.sqrt(dx * dx + dy * dy), 1);
          const minDist = a.r + b.r + 18;
          if (d < minDist) {
            const push = (minDist - d) * 0.14;
            if (a !== drag) {
              a.vx -= (push * dx) / d;
              a.vy -= (push * dy) / d;
            }
            if (b !== drag) {
              b.vx += (push * dx) / d;
              b.vy += (push * dy) / d;
            }
          }
          const rep = ((a.r + b.r + 50) ** 2) / d;
          if (a !== drag) {
            a.vx -= (rep * dx) / d * 0.055;
            a.vy -= (rep * dy) / d * 0.055;
          }
          if (b !== drag) {
            b.vx += (rep * dx) / d * 0.055;
            b.vy += (rep * dy) / d * 0.055;
          }
        });
      });

      edges.forEach((e) => {
        const a = nodes[e.a];
        const b = nodes[e.b];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.max(Math.sqrt(dx * dx + dy * dy), 1);
        const target = a.r + b.r + 56;
        const f = (d - target) * 0.028;
        if (a !== drag) {
          a.vx += (f * dx) / d;
          a.vy += (f * dy) / d;
        }
        if (b !== drag) {
          b.vx -= (f * dx) / d;
          b.vy -= (f * dy) / d;
        }
      });

      nodes.forEach((n) => {
        if (n === drag) return;
        n.vx += (width / 2 - n.x) * 0.0025;
        n.vy += (height / 2 - n.y) * 0.0025;
        const damping = tick < 500 ? 0.82 : 0.9;
        n.vx *= damping;
        n.vy *= damping;
        n.x += n.vx;
        n.y += n.vy;
        clamp(n);
      });
    };

    const draw = () => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, width, height);

      edges.forEach((e) => {
        const a = nodes[e.a];
        const b = nodes[e.b];
        const { x1, y1, x2, y2 } = edgeEndpoints(a, b);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle =
          e.label === "funds" ? "rgba(192,57,43,0.4)" : "rgba(100,100,100,0.25)";
        ctx.lineWidth = e.w;
        ctx.stroke();
      });

      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = NETWORK_COLOR_MAP[n.type];
        ctx.fill();
        ctx.strokeStyle = n === drag ? "#333" : "#ffffff";
        ctx.lineWidth = n === drag ? 3 : 2;
        ctx.stroke();
        drawNodeLabel(ctx, n);
      });
    };

    const loop = () => {
      if (!active) return;
      if (tick < 500 || tick % 4 === 0) force();
      tick++;
      draw();
      rafId = requestAnimationFrame(loop);
    };

    const pointerPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onMouseDown = (e) => {
      const { x, y } = pointerPos(e);
      drag = nodes.find((n) => (x - n.x) ** 2 + (y - n.y) ** 2 < (n.r + 6) ** 2) || null;
      canvas.style.cursor = drag ? "grabbing" : "grab";
    };

    const onMouseMove = (e) => {
      if (!drag) return;
      const { x, y } = pointerPos(e);
      drag.x = x;
      drag.y = y;
      drag.vx = 0;
      drag.vy = 0;
      clamp(drag);
    };

    const onMouseUp = () => {
      drag = null;
      canvas.style.cursor = "grab";
    };

    const setup = () => {
      if (!resize()) return;
      if (tick === 0) initPositions();
      if (!rafId) loop();
    };

    setup();
    const ro = new ResizeObserver(() => {
      const hadSize = width > 0 && height > 0;
      if (!resize()) return;
      if (!hadSize) {
        initPositions();
        tick = 0;
      }
      draw();
    });
    ro.observe(host);

    canvas.addEventListener("mousedown", onMouseDown);
    canvas.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("resize", setup);

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      rafId = 0;
      ro.disconnect();
      canvas.removeEventListener("mousedown", onMouseDown);
      canvas.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("resize", setup);
    };
  }, []);

  return (
    <div className="net-viz-host" ref={hostRef}>
      <canvas ref={canvasRef} className="net-canvas" />
    </div>
  );
}

export function squarify(items, x, y, w, h) {
  if (!items.length) return [];
  const total = items.reduce((s, d) => s + d.value, 0);
  if (items.length === 1) return [{ ...items[0], x, y, w, h }];

  let best = Infinity;
  let split = 1;
  for (let i = 1; i < items.length; i++) {
    const a = items.slice(0, i).reduce((s, d) => s + d.value, 0);
    const b = total - a;
    const ratio = Math.max(a / b, b / a);
    if (ratio < best) {
      best = ratio;
      split = i;
    }
  }

  const pctA = items.slice(0, split).reduce((s, d) => s + d.value, 0) / total;
  let rA, rB;
  if (w >= h) {
    rA = squarify(items.slice(0, split), x, y, w * pctA, h);
    rB = squarify(items.slice(split), x + w * pctA, y, w * (1 - pctA), h);
  } else {
    rA = squarify(items.slice(0, split), x, y, w, h * pctA);
    rB = squarify(items.slice(split), x, y + h * pctA, w, h * (1 - pctA));
  }
  return [...rA, ...rB];
}

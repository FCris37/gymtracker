import { formatDayMonth } from "../lib/dates";

// Grafica sencilla en SVG de la evolucion del peso, con la linea del objetivo
export default function WeightChart({ weights, goalKg }) {
  if (weights.length < 2) {
    return <div className="muted small center chart-empty">Registra tu peso al menos dos días para ver la gráfica.</div>;
  }
  const pts = weights.slice(-30);
  const W = 320, H = 140, P = 24;
  const values = pts.map(p => p.kg).concat(goalKg);
  const min = Math.floor(Math.min(...values) - 1);
  const max = Math.ceil(Math.max(...values) + 1);
  const x = i => P + (i * (W - 2 * P)) / (pts.length - 1);
  const y = v => P / 2 + ((max - v) * (H - P)) / (max - min);
  const path = pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.kg).toFixed(1)}`).join(" ");

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Evolución del peso">
      <line x1={P} x2={W - P} y1={y(goalKg)} y2={y(goalKg)} stroke="#22c55e" strokeDasharray="4 4" strokeWidth="1" />
      <text x={W - P} y={y(goalKg) - 4} fill="#22c55e" fontSize="9" textAnchor="end">objetivo {goalKg}</text>
      <text x={2} y={y(max) + 8} fill="#64748b" fontSize="9">{max}</text>
      <text x={2} y={y(min)} fill="#64748b" fontSize="9">{min}</text>
      <path d={path} fill="none" stroke="#f97316" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {pts.map((p, i) => <circle key={i} cx={x(i)} cy={y(p.kg)} r="3" fill="#f97316" />)}
      <text x={P} y={H - 2} fill="#64748b" fontSize="9">{formatDayMonth(pts[0].date)}</text>
      <text x={W - P} y={H - 2} fill="#64748b" fontSize="9" textAnchor="end">{formatDayMonth(pts[pts.length - 1].date)}</text>
    </svg>
  );
}

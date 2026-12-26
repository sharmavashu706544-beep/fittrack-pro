import { motion } from "motion/react";

function WeightChart({ logs }) {
  const weights = logs.map((log) => log.weight);
  const low = Math.min(...weights) - 1;
  const high = Math.max(...weights) + 1;

  const points = logs.map((log, i) => ({
    id: log._id,
    x: logs.length === 1 ? 300 : 40 + (i * 540) / (logs.length - 1),
    y: 200 - ((log.weight - low) / (high - low)) * 180,
  }));
  const path = "M " + points.map((p) => `${p.x} ${p.y}`).join(" L ");

  return (
    <svg viewBox="0 0 600 230" className="w-full" role="img" aria-label="Weight chart">
      {[high, (high + low) / 2, low].map((value, i) => (
        <g key={i}>
          <line x1="40" x2="580" y1={20 + i * 90} y2={20 + i * 90} stroke="#ffffff18" />
          <text x="0" y={24 + i * 90} fill="#c9ccd1" fontSize="12">{value.toFixed(1)}</text>
        </g>
      ))}
      <motion.path
        key={path}
        d={path}
        fill="none"
        stroke="#d4af37"
        strokeWidth="3"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2 }}
      />
      {points.map((p) => (
        <circle key={p.id} cx={p.x} cy={p.y} r="4" fill="#7cff8a" />
      ))}
      <text x="40" y="222" fill="#c9ccd1" fontSize="12">{logs[0].date}</text>
      <text x="580" y="222" fill="#c9ccd1" fontSize="12" textAnchor="end">{logs[logs.length - 1].date}</text>
    </svg>
  );
}

export default WeightChart;

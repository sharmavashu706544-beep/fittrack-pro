import { motion, useReducedMotion } from "motion/react";
import CountUp from "./CountUp.jsx";

function ProgressRing({ value, goal, label, unit, color }) {
  const reduce = useReducedMotion();
  const length = 2 * Math.PI * 52;
  const progress = Math.min(value / goal || 0, 1);

  return (
    <div className="glass p-5 text-center">
      <svg viewBox="0 0 120 120" className="mx-auto w-40 -rotate-90">
        <circle cx="60" cy="60" r="52" fill="none" stroke="#ffffff18" strokeWidth="9" />
        <motion.circle
          cx="60" cy="60" r="52" fill="none"
          stroke={color} strokeWidth="9" strokeLinecap="round"
          strokeDasharray={length}
          initial={{ strokeDashoffset: length }}
          animate={{ strokeDashoffset: length * (1 - progress) }}
          transition={{ duration: reduce ? 0 : 1 }}
        />
      </svg>
      <p className="mt-3 font-display text-2xl">
        <CountUp value={value} /> / {goal} {unit}
      </p>
      <p className="text-silver">{label}</p>
    </div>
  );
}

export default ProgressRing;

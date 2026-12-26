import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

// h = head, n = neck, p = hip, a/b = arms [elbow, hand], c/d = legs [knee, foot]
const stand = {
  h: [100, 35], n: [100, 52], p: [100, 110],
  a: [[80, 80], [75, 108]], b: [[120, 80], [125, 108]],
  c: [[88, 145], [85, 182]], d: [[112, 145], [115, 182]],
};
const side = {
  ...stand,
  a: [[100, 82], [100, 112]], b: [[100, 82], [100, 112]],
  c: [[100, 145], [100, 182]], d: [[100, 145], [100, 182]],
};

const both = (elbow, hand) => ({ a: [elbow, hand], b: [elbow, hand] });
const legs = (knee, foot) => ({ c: [knee, foot], d: [knee, foot] });
const mirror = ([x, y]) => [200 - x, y];
const front = (elbow, hand) => ({ a: [elbow, hand], b: [mirror(elbow), mirror(hand)] });
const make = (base, ...changes) => Object.assign({}, base, ...changes);

const pushUp = make(side, { h: [45, 95], n: [60, 105], p: [118, 135] }, both([60, 138], [60, 170]), legs([145, 150], [172, 168]));
const lying = make(side, { h: [45, 125], n: [62, 130], p: [115, 130] }, legs([145, 110], [155, 180]));
const seated = make(stand, { h: [100, 60], n: [100, 77], p: [100, 135] }, { c: [[75, 145], [72, 185]], d: [[125, 145], [128, 185]] });
const row = make(side, { h: [55, 70], n: [70, 80], p: [125, 100], b: [[72, 112], [72, 142]] }, legs([128, 140], [125, 182]));
const dip = make(side, { h: [108, 50], n: [110, 67], p: [112, 118] }, both([132, 92], [132, 120]), legs([75, 135], [45, 175]));
const plank = make(side, { h: [45, 125], n: [60, 135], p: [118, 148] }, both([62, 170], [35, 170]), legs([145, 158], [172, 170]));
const crunch = make(side, { h: [40, 165], n: [55, 168], p: [115, 170] }, both([55, 140], [40, 155]), legs([140, 130], [165, 175]));
const walk = make(side, {
  a: [[115, 80], [130, 100]], b: [[85, 80], [70, 100]],
  c: [[82, 143], [65, 180]], d: [[112, 145], [132, 180]],
});

// poses = [start pose, end pose]
const moves = {
  pushup: { poses: [pushUp, make(pushUp, { h: [43, 140], n: [58, 148], p: [118, 156] }, both([84, 142], [60, 170]), legs([145, 162], [172, 170]))] },
  bench: {
    poses: [make(lying, both([78, 152], [75, 108])), make(lying, both([68, 98], [65, 65]))],
    weights: "ab", bench: [35, 140, 130],
  },
  pulldown: {
    poses: [make(seated, front([72, 55], [55, 28])), make(seated, front([62, 108], [60, 78]))],
    bar: true,
  },
  row: {
    poses: [make(row, { a: [[72, 115], [72, 150]] }), make(row, { a: [[108, 68], [98, 105]] })],
    weights: "a", bench: [45, 143, 105],
  },
  squat: {
    poses: [
      make(side, both([72, 62], [45, 62])),
      make(side, { h: [92, 72], n: [96, 88], p: [128, 142] }, both([68, 95], [40, 92]), legs([85, 145], [100, 182])),
    ],
  },
  lunge: {
    poses: [side, make(side, { h: [100, 62], n: [100, 79], p: [100, 137] }, both([100, 109], [100, 139]), { c: [[62, 140], [62, 182]], d: [[122, 172], [158, 180]] })],
  },
  deadlift: {
    poses: [side, make(side, { h: [50, 88], n: [65, 95], p: [122, 108] }, both([68, 125], [70, 154]), legs([108, 145], [102, 182]))],
    weights: "a",
  },
  press: {
    poses: [make(stand, front([66, 68], [70, 38])), make(stand, front([74, 30], [85, 8]))],
    weights: "ab",
  },
  raise: { poses: [stand, make(stand, front([70, 57], [40, 60]))], weights: "ab" },
  curl: { poses: [stand, make(stand, front([80, 82], [76, 54]))], weights: "ab" },
  dip: {
    poses: [dip, make(dip, { h: [108, 80], n: [110, 97], p: [112, 148] }, both([144, 106], [132, 120]), legs([72, 136], [45, 175]))],
    bench: [128, 122, 180],
  },
  plank: { poses: [plank, make(plank, { p: [118, 144] })] },
  crunch: { poses: [crunch, make(crunch, { h: [62, 128], n: [72, 142] }, both([90, 125], [62, 118]))] },
  walk: {
    poses: [walk, make(walk, { a: walk.b, b: walk.a, c: walk.d, d: walk.c })],
    speed: 1.2,
  },
  jack: {
    poses: [stand, make(stand, front([68, 35], [86, 8]), { c: [[76, 142], [55, 178]], d: [[124, 142], [145, 178]] })],
    speed: 1.2,
  },
};

const line = (...points) => "M " + points.map((point) => point.join(" ")).join(" L ");

function ExerciseDemo({ type }) {
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(!reduce);
  const move = moves[type];
  const [start, end] = move.poses;

  const transition = { duration: move.speed || 2.6, repeat: Infinity, ease: "easeInOut" };
  const frames = (get) => (playing ? [get(start), get(end), get(start)] : get(start));

  const part = (get, color, width = 7) => (
    <motion.path
      initial={{ d: get(start) }}
      animate={{ d: frames(get) }}
      transition={transition}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );

  const dot = (get, r, color) => (
    <motion.circle
      r={r}
      fill={color}
      initial={{ cx: get(start)[0], cy: get(start)[1] }}
      animate={{ cx: frames((pose) => get(pose)[0]), cy: frames((pose) => get(pose)[1]) }}
      transition={transition}
    />
  );

  return (
    <div className="mt-3 rounded-xl bg-black/60 p-3 text-center">
      <svg key={String(playing)} viewBox="0 -8 200 200" className="mx-auto w-full max-w-60" role="img" aria-label="Exercise animation">
        <line x1="10" y1="188" x2="190" y2="188" stroke="#ffffff30" strokeWidth="2" />
        {move.bench && (
          <line x1={move.bench[0]} y1={move.bench[1]} x2={move.bench[2]} y2={move.bench[1]} stroke="#777" strokeWidth="8" />
        )}
        {part((s) => line(s.n, ...s.b), "#8d9096")}
        {part((s) => line(s.p, ...s.d), "#8d9096")}
        {part((s) => line(s.n, s.p), "#f5f5f5", 9)}
        {part((s) => line(s.p, ...s.c), "#f5f5f5")}
        {part((s) => line(s.n, ...s.a), "#f5f5f5")}
        {dot((s) => s.h, 11, "#f5f5f5")}
        {move.bar && part((s) => line(s.a[1], s.b[1]), "#d4af37", 5)}
        {move.weights?.includes("a") && dot((s) => s.a[1], 8, "#d4af37")}
        {move.weights?.includes("b") && dot((s) => s.b[1], 8, "#d4af37")}
      </svg>
      <button onClick={() => setPlaying(!playing)} className="text-sm text-neon">
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}

export default ExerciseDemo;

const veins = [
  { d: "M-50 120 C200 80 260 300 480 270 S760 420 1050 360", color: "#ffffff" },
  { d: "M100 -50 C180 200 420 260 380 480 S520 800 470 1050", color: "#d4af37" },
  { d: "M1050 90 C850 180 820 380 620 470 S300 700 -50 760", color: "#ffffff" },
  { d: "M-50 900 C220 820 400 950 640 780 S900 650 1050 700", color: "#d4af37" },
];

function MarbleBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <svg className="marble h-full w-full" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
        {veins.map((vein) => (
          <g key={vein.d} fill="none" stroke={vein.color}>
            <path d={vein.d} strokeWidth="38" opacity="0.03" />
            <path d={vein.d} strokeWidth="10" opacity="0.06" />
            <path d={vein.d} strokeWidth="1.5" opacity="0.35" />
          </g>
        ))}
      </svg>
      {Array.from({ length: 18 }, (_, i) => (
        <span
          key={i}
          className="particle"
          style={{
            left: `${(i * 37) % 100}%`,
            animationDuration: `${12 + (i % 6) * 3}s`,
            animationDelay: `${i * 0.7}s`,
          }}
        />
      ))}
    </div>
  );
}

export default MarbleBackground;

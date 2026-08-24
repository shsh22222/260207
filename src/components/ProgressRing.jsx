// ─── Progress Ring Component ────────────────────────────
export default function ProgressRing({ percent, size = 120, stroke = 10 }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percent / 100) * circ;
  const color = percent >= 70 ? '#10b981' : percent >= 50 ? '#f59e0b' : '#ef4444';

  return (
    <svg width={size} height={size} className="animate-ring">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e2e8f0" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke={color} strokeWidth={stroke} strokeLinecap="round"
        strokeDasharray={circ} strokeDashoffset={offset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        className="transition-all duration-1000 ease-out"
      />
      <text x="50%" y="50%" textAnchor="middle" dy="0.35em"
        className="text-2xl font-bold" fill="#1e293b" style={{ fontSize: size * 0.22 }}>
        {percent}%
      </text>
    </svg>
  );
}

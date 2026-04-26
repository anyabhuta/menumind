export default function ScoreBar({ score, max = 100 }) {
  const pct = Math.min(100, (score / max) * 100);
  const color = pct >= 80 ? 'bg-amber' : pct >= 60 ? 'bg-amber-light' : 'bg-stone-300';
  return (
    <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
      <div className={`h-full ${color} rounded-full transition-all duration-500`} style={{ width: `${pct}%` }} />
    </div>
  );
}

import { getReviews, SEED_CREATORS, getCreator, calcCombined } from '../data/mockData';
import { Link } from 'react-router-dom';

function fmt(n) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n;
}

export default function Leaderboard() {
  const allReviews = getReviews();
  const localCreator = getCreator();
  const allCreators = localCreator ? [...SEED_CREATORS, localCreator] : SEED_CREATORS;

  const ranked = allCreators.map(c => {
    const reviews = allReviews.filter(r => r.creatorId === c.id);
    const avgScore = reviews.length
      ? reviews.reduce((acc, r) => acc + Number(calcCombined(r.vibe, r.taste, r.plating)), 0) / reviews.length
      : 0;
    const restaurants = new Set(reviews.map(r => r.restaurantId)).size;
    return { ...c, reviewCount: reviews.length, avgScore: avgScore.toFixed(1), restaurants };
  }).sort((a, b) => b.reviewCount - a.reviewCount || b.avgScore - a.avgScore);

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-amber font-semibold mb-2">April 2026</p>
        <h1 className="text-3xl font-semibold tracking-tight text-charcoal">Creator Leaderboard</h1>
        <p className="text-charcoal-muted mt-1">Top Austin food creators ranked by dish reviews this month.</p>
      </div>

      {/* Podium top 3 */}
      {ranked.length >= 3 && (
        <div className="grid grid-cols-3 gap-3 mb-8">
          {[ranked[1], ranked[0], ranked[2]].map((c, i) => {
            const pos = [2, 1, 3][i];
            const heights = ['h-28', 'h-36', 'h-24'];
            return (
              <div key={c.id} className={`flex flex-col items-center justify-end ${heights[i]}`}>
                <div className="text-center mb-2">
                  <div className={`w-10 h-10 rounded-full mx-auto flex items-center justify-center text-sm font-semibold mb-1 ${pos === 1 ? 'bg-amber text-white' : 'bg-stone-200 text-charcoal'}`}>
                    {c.avatar}
                  </div>
                  <p className="text-xs font-medium text-charcoal truncate px-1">{c.name.split(' ')[0]}</p>
                  <p className="text-xs text-charcoal-muted">{c.reviewCount} reviews</p>
                </div>
                <div className={`w-full rounded-t-lg flex items-center justify-center py-2 ${pos === 1 ? 'bg-amber text-white' : 'bg-stone-100 text-charcoal-muted'}`}>
                  <span className="text-sm font-bold">#{pos}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Full list */}
      <div className="space-y-2">
        {ranked.map((c, i) => (
          <div
            key={c.id}
            className={`flex items-center gap-4 border rounded-lg px-4 py-3 ${i === 0 ? 'border-amber bg-cream-warm' : 'border-stone-200'}`}
          >
            <span className={`text-sm font-bold w-6 text-center shrink-0 ${i === 0 ? 'text-amber' : 'text-charcoal-muted'}`}>
              {i + 1}
            </span>
            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${i === 0 ? 'bg-amber text-white' : 'bg-stone-100 text-charcoal'}`}>
              {c.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-sm text-charcoal truncate">{c.name}</p>
                {c.id === 'local' && (
                  <span className="text-xs bg-amber text-white px-1.5 py-0.5 rounded font-medium">You</span>
                )}
              </div>
              <p className="text-xs text-charcoal-muted">{c.handle} · {fmt(c.followers)} followers</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-sm font-semibold text-charcoal">{c.reviewCount}</p>
              <p className="text-xs text-charcoal-muted">reviews</p>
            </div>
            <div className="text-right shrink-0 w-14">
              <p className="text-sm font-semibold text-amber">{c.avgScore}</p>
              <p className="text-xs text-charcoal-muted">avg</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-stone-200">
        <Link to="/creator" className="text-sm font-medium text-amber hover:text-amber-dark">
          + Add your reviews to climb the board →
        </Link>
      </div>
    </div>
  );
}

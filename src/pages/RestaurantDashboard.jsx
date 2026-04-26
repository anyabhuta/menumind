import { Link, useNavigate } from 'react-router-dom';
import ScoreBar from '../components/ScoreBar';
import { RESTAURANTS, SEED_CREATORS, getReviews, getCreator, calcCombined } from '../data/mockData';

function fmt(n) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n;
}

export default function RestaurantDashboard({ restaurantId, onLogout }) {
  const navigate = useNavigate();
  const restaurant = RESTAURANTS.find(r => r.id === restaurantId);
  const allReviews = getReviews();
  const localCreator = getCreator();
  const allCreators = localCreator ? [...SEED_CREATORS, localCreator] : SEED_CREATORS;

  if (!restaurant) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <p className="text-charcoal-muted">Not logged in.</p>
        <Link to="/restaurant/login" className="text-amber text-sm hover:text-amber-dark">Sign in →</Link>
      </div>
    );
  }

  const restoReviews = allReviews.filter(r => r.restaurantId === restaurantId);
  const creatorIds = [...new Set(restoReviews.map(r => r.creatorId))];
  const visitingCreators = creatorIds.map(id => allCreators.find(c => c.id === id)).filter(Boolean);
  const totalVisits = creatorIds.length;

  // Per-dish stats
  const dishMap = {};
  restoReviews.forEach(r => {
    if (!dishMap[r.dishId]) dishMap[r.dishId] = { name: r.dishName, ratings: [] };
    dishMap[r.dishId].ratings.push({ vibe: r.vibe, taste: r.taste, plating: r.plating });
  });

  const dishStats = Object.entries(dishMap).map(([id, d]) => {
    const avg = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length;
    const vibe = avg(d.ratings.map(r => r.vibe));
    const taste = avg(d.ratings.map(r => r.taste));
    const plating = avg(d.ratings.map(r => r.plating));
    return { id, name: d.name, count: d.ratings.length, combined: Number(calcCombined(vibe, taste, plating)), vibe, taste, plating };
  }).sort((a, b) => b.combined - a.combined);

  const top3 = dishStats.slice(0, 3);
  const lowest = dishStats.length ? dishStats[dishStats.length - 1] : null;

  function handleLogout() {
    onLogout();
    navigate('/restaurant/login');
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-amber font-semibold mb-1">Restaurant Dashboard</p>
          <h1 className="text-2xl font-semibold tracking-tight text-charcoal">{restaurant.name}</h1>
          <p className="text-sm text-charcoal-muted">{restaurant.cuisine} · {restaurant.neighborhood}</p>
        </div>
        <button onClick={handleLogout} className="text-xs text-charcoal-muted hover:text-charcoal border border-stone-200 px-3 py-1.5 rounded transition-colors">
          Sign out
        </button>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-3 border border-stone-200 rounded-lg overflow-hidden mb-8">
        {[
          { label: 'Creator Visits', value: totalVisits },
          { label: 'Dishes Rated', value: restoReviews.length },
          { label: 'Avg Dish Score', value: dishStats.length ? `${(dishStats.reduce((a, d) => a + d.combined, 0) / dishStats.length).toFixed(0)}` : '—' },
        ].map((s, i) => (
          <div key={s.label} className={`py-5 text-center ${i < 2 ? 'border-r border-stone-200' : ''}`}>
            <p className="text-3xl font-semibold text-charcoal">{s.value}</p>
            <p className="text-xs text-charcoal-muted mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Top dishes */}
        <div className="border border-stone-200 rounded-lg p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-muted mb-4">Top 3 Rated Dishes</p>
          {top3.length === 0 ? (
            <p className="text-sm text-charcoal-muted">No ratings yet.</p>
          ) : (
            <div className="space-y-4">
              {top3.map((d, i) => (
                <div key={d.id}>
                  <div className="flex justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-amber">#{i + 1}</span>
                      <p className="text-sm font-medium text-charcoal">{d.name}</p>
                    </div>
                    <span className="text-sm font-semibold text-amber">{d.combined}</span>
                  </div>
                  <ScoreBar score={d.combined} />
                  <p className="text-xs text-charcoal-muted mt-1">{d.count} review{d.count !== 1 ? 's' : ''}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Flagged item + creator list */}
        <div className="space-y-4">
          {lowest && lowest.combined < 70 && (
            <div className="border border-red-100 bg-red-50 rounded-lg p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-red-400 mb-2">Needs Attention</p>
              <p className="font-semibold text-charcoal">{lowest.name}</p>
              <p className="text-sm text-charcoal-muted">Avg score: <span className="font-semibold text-red-500">{lowest.combined}</span></p>
              <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-charcoal-muted">
                {[['Vibe', lowest.vibe], ['Taste', lowest.taste], ['Plating', lowest.plating]].map(([k, v]) => (
                  <div key={k}>
                    <p className="mb-1">{k}</p>
                    <p className="font-medium text-charcoal">{Number(v).toFixed(1)}/5</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="border border-stone-200 rounded-lg p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-muted mb-4">Creator Visits</p>
            {visitingCreators.length === 0 ? (
              <p className="text-sm text-charcoal-muted">No creators have visited yet.</p>
            ) : (
              <div className="space-y-3">
                {visitingCreators.map(c => {
                  const cReviews = restoReviews.filter(r => r.creatorId === c.id);
                  return (
                    <div key={c.id} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-stone-100 text-charcoal text-xs font-semibold flex items-center justify-center shrink-0">
                        {c.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-charcoal">{c.name}</p>
                        <p className="text-xs text-charcoal-muted">{c.handle} · {fmt(c.followers)} followers</p>
                      </div>
                      <span className="text-xs text-charcoal-muted shrink-0">{cReviews.length} dish{cReviews.length !== 1 ? 'es' : ''}</span>
                    </div>
                  );
                })}
              </div>
            )}
            <Link to="/restaurant/collab" className="inline-block mt-4 text-xs font-medium text-amber hover:text-amber-dark">
              Send collab invite →
            </Link>
          </div>
        </div>
      </div>

      {/* Full dish impact scores */}
      <div className="border border-stone-200 rounded-lg p-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-muted mb-4">Full Menu Impact</p>
        {dishStats.length === 0 ? (
          <p className="text-sm text-charcoal-muted">No dish ratings yet.</p>
        ) : (
          <div className="space-y-3">
            {dishStats.map(d => (
              <div key={d.id} className="grid grid-cols-[1fr_6rem_2.5rem] gap-3 items-center">
                <p className="text-sm text-charcoal truncate">{d.name}</p>
                <ScoreBar score={d.combined} />
                <span className="text-sm font-semibold text-amber text-right">{d.combined}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';
import ScoreBar from '../components/ScoreBar';
import { getCreator, getReviews, RESTAURANTS, SEED_CREATORS, calcPalateScore, calcCombined } from '../data/mockData';

function fmt(n) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n;
}

export default function CreatorProfile() {
  const localCreator = getCreator();
  const creator = localCreator || SEED_CREATORS[0];
  const allReviews = getReviews();
  const reviews = allReviews.filter(r => r.creatorId === creator.id);
  const palate = calcPalateScore(reviews);

  const visitedRestaurantIds = [...new Set(reviews.map(r => r.restaurantId))];
  const visitedRestaurants = visitedRestaurantIds.map(id => RESTAURANTS.find(r => r.id === id)).filter(Boolean);

  const dishMap = {};
  reviews.forEach(r => {
    if (!dishMap[r.dishId]) dishMap[r.dishId] = { name: r.dishName, restaurantId: r.restaurantId, ratings: [] };
    dishMap[r.dishId].ratings.push({ vibe: r.vibe, taste: r.taste, plating: r.plating });
  });

  const ratedDishes = Object.values(dishMap).map(d => {
    const avg = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length;
    const vibe = avg(d.ratings.map(r => r.vibe));
    const taste = avg(d.ratings.map(r => r.taste));
    const plating = avg(d.ratings.map(r => r.plating));
    return { ...d, combined: Number(calcCombined(vibe, taste, plating)) };
  }).sort((a, b) => b.combined - a.combined);

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      {/* Profile header */}
      <div className="flex items-start gap-5 mb-8">
        <div className="w-16 h-16 rounded-full bg-charcoal text-cream text-xl font-semibold flex items-center justify-center shrink-0">
          {creator.avatar || creator.name?.split(' ').map(n => n[0]).join('').slice(0, 2)}
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight text-charcoal">{creator.name}</h1>
          <p className="text-amber text-sm font-medium">{creator.handle}</p>
          {creator.bio && <p className="text-charcoal-muted text-sm mt-1">{creator.bio}</p>}
          <div className="flex items-center gap-4 mt-2 text-xs text-charcoal-muted">
            <span>{fmt(creator.followers)} followers</span>
            <span>{creator.city}</span>
            <span>{reviews.length} dish{reviews.length !== 1 ? 'es' : ''} rated</span>
          </div>
        </div>
        <div className="text-right shrink-0">
          <p className="text-3xl font-bold text-amber">{palate}</p>
          <p className="text-xs text-charcoal-muted mt-0.5">Palate Score</p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 border border-stone-200 rounded-lg overflow-hidden mb-8">
        {[
          { label: 'Restaurants', value: visitedRestaurants.length },
          { label: 'Dishes Rated', value: reviews.length },
          { label: 'Avg Score', value: reviews.length ? `${(reviews.reduce((a, r) => a + calcCombined(r.vibe, r.taste, r.plating) / 100, 0) / reviews.length * 100).toFixed(0)}` : '—' },
        ].map((s, i) => (
          <div key={s.label} className={`py-4 text-center ${i < 2 ? 'border-r border-stone-200' : ''}`}>
            <p className="text-2xl font-semibold text-charcoal">{s.value}</p>
            <p className="text-xs text-charcoal-muted mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {reviews.length === 0 ? (
        <div className="text-center py-16 border border-stone-200 rounded-lg">
          <p className="text-charcoal-muted mb-4">No visits logged yet.</p>
          <Link to="/creator" className="text-sm font-medium text-amber hover:text-amber-dark">Start your first check-in →</Link>
        </div>
      ) : (
        <>
          {/* Top Dishes */}
          <div className="mb-8">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-charcoal-muted mb-4">Top Rated Dishes</h2>
            <div className="space-y-2">
              {ratedDishes.slice(0, 6).map((d) => {
                const resto = RESTAURANTS.find(r => r.id === d.restaurantId);
                return (
                  <div key={d.name} className="flex items-center gap-4 border border-stone-200 rounded-lg px-4 py-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-charcoal truncate">{d.name}</p>
                      <p className="text-xs text-charcoal-muted">{resto?.name}</p>
                    </div>
                    <div className="w-28 shrink-0">
                      <ScoreBar score={d.combined} />
                    </div>
                    <span className="text-sm font-semibold text-amber w-8 text-right">{d.combined}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Visited Spots */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-charcoal-muted mb-4">Visited Spots</h2>
            <div className="space-y-2">
              {visitedRestaurants.map(r => {
                const restoReviews = reviews.filter(rv => rv.restaurantId === r.id);
                return (
                  <div key={r.id} className="flex items-center gap-4 border border-stone-200 rounded-lg p-3">
                    <img src={r.image} alt={r.name} className="w-12 h-12 rounded object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-charcoal">{r.name}</p>
                      <p className="text-xs text-charcoal-muted">{r.cuisine} · {r.neighborhood}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-charcoal-muted">{restoReviews.length} dish{restoReviews.length !== 1 ? 'es' : ''}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      <div className="mt-8 pt-6 border-t border-stone-200 flex gap-3">
        <Link to="/creator" className="flex-1 text-center border border-stone-200 text-sm text-charcoal py-2.5 rounded hover:border-charcoal transition-colors">
          New Check-in
        </Link>
        <Link to="/leaderboard" className="flex-1 text-center bg-amber text-white text-sm py-2.5 rounded hover:bg-amber-dark transition-colors">
          Leaderboard
        </Link>
      </div>
    </div>
  );
}

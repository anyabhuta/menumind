import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StarRating from '../components/StarRating';
import { RESTAURANTS, getCreator, saveCreator, saveReview, calcCombined } from '../data/mockData';

const STEPS = ['profile', 'restaurant', 'menu', 'compose'];

function groupByCategory(menu) {
  return menu.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});
}

export default function Creator() {
  const navigate = useNavigate();
  const existing = getCreator();
  const [step, setStep] = useState(existing ? 'restaurant' : 'profile');

  // Profile state
  const [profile, setProfile] = useState(existing || { name: '', handle: '', followers: '', city: 'Austin' });

  // Restaurant + menu state
  const [search, setSearch] = useState('');
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [ratings, setRatings] = useState({});
  const [activeDish, setActiveDish] = useState(null);

  // Compose state
  const [caption, setCaption] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const filtered = RESTAURANTS.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.neighborhood.toLowerCase().includes(search.toLowerCase())
  );

  function handleSaveProfile(e) {
    e.preventDefault();
    if (!profile.name || !profile.handle || !profile.followers) return;
    const handle = profile.handle.startsWith('@') ? profile.handle : `@${profile.handle}`;
    const saved = { ...profile, handle, id: 'local', avatar: profile.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() };
    saveCreator(saved);
    setProfile(saved);
    setStep('restaurant');
  }

  function handleSelectRestaurant(r) {
    setSelectedRestaurant(r);
    setRatings({});
    setActiveDish(null);
    setStep('menu');
  }

  function setDishRating(dishId, axis, val) {
    setRatings(prev => ({
      ...prev,
      [dishId]: { ...(prev[dishId] || { vibe: 0, taste: 0, plating: 0 }), [axis]: val },
    }));
  }

  function topRatedDish() {
    const entries = Object.entries(ratings).filter(([, r]) => r.vibe && r.taste && r.plating);
    if (!entries.length) return null;
    const [id, r] = entries.sort((a, b) => (b[1].vibe + b[1].taste + b[1].plating) - (a[1].vibe + a[1].taste + a[1].plating))[0];
    const dish = selectedRestaurant.menu.find(d => d.id === id);
    return { ...dish, ...r, combined: calcCombined(r.vibe, r.taste, r.plating) };
  }

  function handleCompose() {
    const top = topRatedDish();
    const creator = getCreator();
    const template = top
      ? `Spent the evening at ${selectedRestaurant.name} in Austin 🍴\n\nThe standout? ${top.name} — scoring a ${top.combined}/100 on my MenuMind scale.\nVibe: ${top.vibe}/5 · Taste: ${top.taste}/5 · Plating: ${top.plating}/5\n\nHonest food content, always. Follow for more Austin eats.\n\n#AustinFood #MenuMind #${selectedRestaurant.name.replace(/\s/g, '')} ${creator?.handle || ''}`
      : `Just visited ${selectedRestaurant.name} in Austin! Great experience.\n\n#AustinFood #MenuMind ${creator?.handle || ''}`;
    setCaption(template);
    setStep('compose');
  }

  function handleSubmit() {
    const creator = getCreator();
    const ratedEntries = Object.entries(ratings).filter(([, r]) => r.vibe && r.taste && r.plating);
    ratedEntries.forEach(([dishId, r]) => {
      const dish = selectedRestaurant.menu.find(d => d.id === dishId);
      saveReview({
        id: `local_${Date.now()}_${dishId}`,
        creatorId: creator?.id || 'local',
        restaurantId: selectedRestaurant.id,
        dishId,
        dishName: dish.name,
        vibe: r.vibe,
        taste: r.taste,
        plating: r.plating,
        date: new Date().toISOString().split('T')[0],
      });
    });
    setSubmitted(true);
  }

  function handleCopy() {
    navigator.clipboard.writeText(caption).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const ratedCount = Object.values(ratings).filter(r => r.vibe && r.taste && r.plating).length;
  const top = step === 'compose' ? topRatedDish() : null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-10">
        {['Profile', 'Restaurant', 'Rate Dishes', 'Compose'].map((label, i) => {
          const key = STEPS[i];
          const active = step === key;
          const done = STEPS.indexOf(step) > i;
          return (
            <div key={label} className="flex items-center gap-2">
              <div className={`w-6 h-6 rounded-full text-xs font-semibold flex items-center justify-center ${
                done ? 'bg-charcoal text-cream' : active ? 'bg-amber text-white' : 'bg-stone-200 text-charcoal-muted'
              }`}>
                {done ? '✓' : i + 1}
              </div>
              <span className={`text-xs ${active ? 'text-charcoal font-medium' : 'text-charcoal-muted'}`}>{label}</span>
              {i < 3 && <span className="text-stone-200 text-xs">—</span>}
            </div>
          );
        })}
      </div>

      {/* Step: Profile */}
      {step === 'profile' && (
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-charcoal mb-2">Welcome to MenuMind</h1>
          <p className="text-charcoal-muted mb-8">Set up your creator profile to start logging restaurant visits.</p>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-charcoal-muted uppercase tracking-widest mb-1.5">Full Name</label>
              <input
                className="w-full border border-stone-200 rounded px-3 py-2.5 text-sm text-charcoal bg-cream focus:outline-none focus:border-amber"
                placeholder="Maya Chen"
                value={profile.name}
                onChange={e => setProfile(p => ({ ...p, name: e.target.value }))}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-charcoal-muted uppercase tracking-widest mb-1.5">Instagram Handle</label>
              <input
                className="w-full border border-stone-200 rounded px-3 py-2.5 text-sm text-charcoal bg-cream focus:outline-none focus:border-amber"
                placeholder="@yourhandle"
                value={profile.handle}
                onChange={e => setProfile(p => ({ ...p, handle: e.target.value }))}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-charcoal-muted uppercase tracking-widest mb-1.5">Follower Count</label>
              <input
                type="number"
                className="w-full border border-stone-200 rounded px-3 py-2.5 text-sm text-charcoal bg-cream focus:outline-none focus:border-amber"
                placeholder="10000"
                value={profile.followers}
                onChange={e => setProfile(p => ({ ...p, followers: e.target.value }))}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-charcoal-muted uppercase tracking-widest mb-1.5">City</label>
              <input
                className="w-full border border-stone-200 rounded px-3 py-2.5 text-sm text-charcoal bg-cream focus:outline-none focus:border-amber"
                value={profile.city}
                onChange={e => setProfile(p => ({ ...p, city: e.target.value }))}
              />
            </div>
            <button type="submit" className="w-full bg-charcoal text-cream rounded py-3 text-sm font-medium hover:bg-charcoal-light transition-colors mt-2">
              Create Profile
            </button>
          </form>
        </div>
      )}

      {/* Step: Restaurant */}
      {step === 'restaurant' && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-semibold tracking-tight text-charcoal">Check In</h1>
            <button onClick={() => navigate('/creator/profile')} className="text-xs text-amber hover:text-amber-dark">
              View Profile →
            </button>
          </div>
          <p className="text-charcoal-muted mb-6">Search for a restaurant to start rating dishes.</p>
          <input
            className="w-full border border-stone-200 rounded px-3 py-2.5 text-sm text-charcoal bg-cream focus:outline-none focus:border-amber mb-4"
            placeholder="Search restaurants or neighborhoods..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <div className="space-y-3">
            {filtered.map(r => (
              <button
                key={r.id}
                onClick={() => handleSelectRestaurant(r)}
                className="w-full text-left border border-stone-200 rounded-lg overflow-hidden hover:border-amber transition-colors group"
              >
                <div className="flex items-center gap-4 p-4">
                  <img src={r.image} alt={r.name} className="w-16 h-16 rounded object-cover shrink-0" />
                  <div className="min-w-0">
                    <p className="font-semibold text-charcoal group-hover:text-amber transition-colors">{r.name}</p>
                    <p className="text-xs text-charcoal-muted mt-0.5">{r.cuisine} · {r.neighborhood}</p>
                    <p className="text-xs text-charcoal-muted">{r.address}</p>
                  </div>
                  <span className="text-charcoal-muted text-lg ml-auto">→</span>
                </div>
              </button>
            ))}
            {filtered.length === 0 && (
              <p className="text-center text-charcoal-muted text-sm py-8">No restaurants found.</p>
            )}
          </div>
        </div>
      )}

      {/* Step: Menu / Rating */}
      {step === 'menu' && selectedRestaurant && (
        <div>
          <button onClick={() => setStep('restaurant')} className="text-xs text-charcoal-muted hover:text-charcoal mb-4 flex items-center gap-1">
            ← Back
          </button>
          <div className="flex items-center gap-4 mb-6">
            <img src={selectedRestaurant.image} alt={selectedRestaurant.name} className="w-14 h-14 rounded object-cover" />
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-charcoal">{selectedRestaurant.name}</h1>
              <p className="text-sm text-charcoal-muted">{selectedRestaurant.cuisine} · {selectedRestaurant.neighborhood}</p>
            </div>
          </div>
          <p className="text-sm text-charcoal-muted mb-5">Select a dish to rate it on vibe, taste, and plating.</p>

          {Object.entries(groupByCategory(selectedRestaurant.menu)).map(([cat, dishes]) => (
            <div key={cat} className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-muted mb-3">{cat}</p>
              <div className="space-y-2">
                {dishes.map(dish => {
                  const r = ratings[dish.id] || {};
                  const isRated = r.vibe && r.taste && r.plating;
                  const isOpen = activeDish === dish.id;
                  return (
                    <div key={dish.id} className={`border rounded-lg transition-colors ${isRated ? 'border-amber bg-cream-warm' : 'border-stone-200 bg-cream'}`}>
                      <button
                        className="w-full flex items-center justify-between px-4 py-3 text-left"
                        onClick={() => setActiveDish(isOpen ? null : dish.id)}
                      >
                        <span className="font-medium text-sm text-charcoal">{dish.name}</span>
                        <div className="flex items-center gap-3">
                          {isRated && (
                            <span className="text-xs font-semibold text-amber">{calcCombined(r.vibe, r.taste, r.plating)}</span>
                          )}
                          <span className="text-charcoal-muted text-sm">{isOpen ? '−' : '+'}</span>
                        </div>
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 space-y-3 border-t border-stone-100 pt-3">
                          <StarRating label="Vibe" value={r.vibe || 0} onChange={v => setDishRating(dish.id, 'vibe', v)} />
                          <StarRating label="Taste" value={r.taste || 0} onChange={v => setDishRating(dish.id, 'taste', v)} />
                          <StarRating label="Plating" value={r.plating || 0} onChange={v => setDishRating(dish.id, 'plating', v)} />
                          {isRated && (
                            <div className="pt-1 flex items-center justify-between">
                              <span className="text-xs text-charcoal-muted">Combined score</span>
                              <span className="text-lg font-semibold text-amber">{calcCombined(r.vibe, r.taste, r.plating)}<span className="text-xs text-charcoal-muted font-normal">/100</span></span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {ratedCount > 0 && (
            <div className="sticky bottom-4 mt-6">
              <button
                onClick={handleCompose}
                className="w-full bg-amber text-white rounded py-3.5 text-sm font-medium hover:bg-amber-dark transition-colors"
              >
                Compose Post · {ratedCount} dish{ratedCount > 1 ? 'es' : ''} rated
              </button>
            </div>
          )}
        </div>
      )}

      {/* Step: Compose */}
      {step === 'compose' && (
        <div>
          <button onClick={() => setStep('menu')} className="text-xs text-charcoal-muted hover:text-charcoal mb-4 flex items-center gap-1">
            ← Back to Menu
          </button>
          <h1 className="text-3xl font-semibold tracking-tight text-charcoal mb-2">Compose Your Post</h1>
          <p className="text-charcoal-muted mb-6">Edit your caption, then export to Instagram.</p>

          {top && (
            <div className="bg-cream-warm border border-stone-200 rounded-lg p-4 mb-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-muted mb-2">Top Rated Dish</p>
              <div className="flex justify-between items-center">
                <p className="font-semibold text-charcoal">{top.name}</p>
                <span className="text-xl font-bold text-amber">{top.combined}</span>
              </div>
              <p className="text-xs text-charcoal-muted mt-1">Vibe {top.vibe} · Taste {top.taste} · Plating {top.plating}</p>
            </div>
          )}

          <textarea
            className="w-full border border-stone-200 rounded-lg p-4 text-sm text-charcoal bg-cream focus:outline-none focus:border-amber resize-none leading-relaxed"
            rows={8}
            value={caption}
            onChange={e => setCaption(e.target.value)}
          />

          <div className="flex gap-3 mt-4">
            <button
              onClick={handleCopy}
              className="flex-1 border border-stone-200 text-charcoal rounded py-3 text-sm font-medium hover:border-charcoal transition-colors"
            >
              {copied ? 'Copied!' : 'Copy Caption'}
            </button>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleCopy}
              className="flex-1 bg-charcoal text-cream rounded py-3 text-sm font-medium hover:bg-charcoal-light transition-colors text-center"
            >
              Export to IG →
            </a>
          </div>

          {!submitted ? (
            <button
              onClick={handleSubmit}
              className="w-full mt-3 bg-amber text-white rounded py-3 text-sm font-medium hover:bg-amber-dark transition-colors"
            >
              Save Visit to Profile
            </button>
          ) : (
            <div className="mt-3 bg-stone-50 border border-stone-200 rounded p-3 text-center">
              <p className="text-sm font-medium text-charcoal">Visit saved!</p>
              <button onClick={() => navigate('/creator/profile')} className="text-xs text-amber mt-1 hover:text-amber-dark">
                View your profile →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

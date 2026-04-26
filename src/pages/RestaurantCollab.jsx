import { useState } from 'react';
import { SEED_CREATORS, getCreator, RESTAURANTS, getReviews } from '../data/mockData';
import { Link } from 'react-router-dom';

const PERKS = ['Free Meal', 'Discount (20%)', 'Paid Post', 'Exclusive Tasting Event'];

function fmt(n) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n;
}

export default function RestaurantCollab({ restaurantId }) {
  const restaurant = RESTAURANTS.find(r => r.id === restaurantId);
  const allReviews = getReviews();
  const localCreator = getCreator();
  const allCreators = localCreator ? [...SEED_CREATORS, localCreator] : SEED_CREATORS;

  const visitingCreatorIds = [...new Set(allReviews.filter(r => r.restaurantId === restaurantId).map(r => r.creatorId))];
  const visitingCreators = visitingCreatorIds.map(id => allCreators.find(c => c.id === id)).filter(Boolean);
  const otherCreators = allCreators.filter(c => !visitingCreatorIds.includes(c.id));

  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ title: '', description: '', perk: PERKS[0] });
  const [sent, setSent] = useState(new Set());
  const [sending, setSending] = useState(false);

  if (!restaurant) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <p className="text-charcoal-muted">Not logged in.</p>
        <Link to="/restaurant/login" className="text-amber text-sm">Sign in →</Link>
      </div>
    );
  }

  function handleSend(e) {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSent(prev => new Set([...prev, selected.id]));
      setSelected(null);
      setForm({ title: '', description: '', perk: PERKS[0] });
      setSending(false);
    }, 700);
  }

  function CreatorCard({ c, tag }) {
    const wasSent = sent.has(c.id);
    return (
      <div className="flex items-center gap-3 border border-stone-200 rounded-lg px-4 py-3">
        <div className="w-9 h-9 rounded-full bg-stone-100 text-charcoal text-xs font-semibold flex items-center justify-center shrink-0">
          {c.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-charcoal">{c.name}</p>
            {tag && <span className="text-xs bg-amber/10 text-amber px-1.5 rounded">{tag}</span>}
          </div>
          <p className="text-xs text-charcoal-muted">{c.handle} · {fmt(c.followers)} followers</p>
        </div>
        {wasSent ? (
          <span className="text-xs text-green-600 font-medium shrink-0">Sent ✓</span>
        ) : (
          <button
            onClick={() => setSelected(c)}
            className="text-xs text-amber font-medium hover:text-amber-dark shrink-0"
          >
            Invite
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-amber font-semibold mb-1">Collab Center</p>
        <h1 className="text-2xl font-semibold tracking-tight text-charcoal">{restaurant.name}</h1>
        <p className="text-sm text-charcoal-muted">Send creator collaboration briefs directly from your dashboard.</p>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-cream rounded-lg border border-stone-200 w-full max-w-md p-6">
            <div className="flex justify-between items-start mb-5">
              <div>
                <p className="font-semibold text-charcoal">{selected.name}</p>
                <p className="text-xs text-charcoal-muted">{selected.handle} · {fmt(selected.followers)} followers</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-charcoal-muted hover:text-charcoal text-lg leading-none">×</button>
            </div>

            <form onSubmit={handleSend} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-charcoal-muted uppercase tracking-widest mb-1.5">Collab Title</label>
                <input
                  className="w-full border border-stone-200 rounded px-3 py-2.5 text-sm text-charcoal bg-cream focus:outline-none focus:border-amber"
                  placeholder="Spring Menu Feature"
                  value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-charcoal-muted uppercase tracking-widest mb-1.5">Brief Description</label>
                <textarea
                  className="w-full border border-stone-200 rounded px-3 py-2.5 text-sm text-charcoal bg-cream focus:outline-none focus:border-amber resize-none"
                  rows={3}
                  placeholder="We'd love for you to try our new spring dishes and share your experience..."
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-charcoal-muted uppercase tracking-widest mb-1.5">Offered Perk</label>
                <div className="grid grid-cols-2 gap-2">
                  {PERKS.map(p => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setForm(f => ({ ...f, perk: p }))}
                      className={`py-2 px-3 rounded border text-sm transition-colors ${
                        form.perk === p ? 'border-amber bg-amber text-white' : 'border-stone-200 text-charcoal hover:border-amber'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3 pt-1">
                <button type="button" onClick={() => setSelected(null)} className="flex-1 border border-stone-200 rounded py-2.5 text-sm text-charcoal hover:border-charcoal transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={sending} className="flex-1 bg-amber text-white rounded py-2.5 text-sm font-medium hover:bg-amber-dark transition-colors disabled:opacity-50">
                  {sending ? 'Sending…' : 'Send Brief'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {visitingCreators.length > 0 && (
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-muted mb-3">Already Visited</p>
          <div className="space-y-2">
            {visitingCreators.map(c => <CreatorCard key={c.id} c={c} tag="Visited" />)}
          </div>
        </div>
      )}

      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-muted mb-3">Discover Creators</p>
        <div className="space-y-2">
          {otherCreators.map(c => <CreatorCard key={c.id} c={c} />)}
        </div>
      </div>

      {sent.size > 0 && (
        <div className="mt-6 bg-green-50 border border-green-100 rounded-lg p-4 text-sm text-green-700">
          {sent.size} collab invite{sent.size > 1 ? 's' : ''} sent this session.
        </div>
      )}

      <div className="mt-8 pt-6 border-t border-stone-200">
        <Link to="/restaurant/dashboard" className="text-sm text-amber hover:text-amber-dark">
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

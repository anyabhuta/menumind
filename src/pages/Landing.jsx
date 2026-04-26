import { Link } from 'react-router-dom';

const FEATURES_CREATOR = [
  { icon: '📍', title: 'Check In Anywhere', desc: 'Log visits to Austin restaurants and rate every dish you try.' },
  { icon: '✦', title: 'Rate Three Ways', desc: 'Vibe, taste, and plating — get a combined score for every plate.' },
  { icon: '📲', title: 'Export to Instagram', desc: 'One-tap caption generation with your ratings pre-filled.' },
];

const FEATURES_RESTO = [
  { icon: '📊', title: 'Creator Analytics', desc: 'See which creators visited and what they thought of every dish.' },
  { icon: '🏆', title: 'Menu Performance', desc: 'Track your top and bottom performers across all creator visits.' },
  { icon: '🤝', title: 'Collab Invites', desc: 'Send curated collab briefs directly to creators who already love you.' },
];

export default function Landing() {
  return (
    <div className="bg-cream min-h-screen">
      {/* Hero */}
      <div className="max-w-5xl mx-auto px-4 pt-20 pb-16 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-amber font-semibold mb-5">Austin Food Intelligence</p>
        <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-charcoal leading-tight mb-6">
          Where creators rate dishes.<br />
          <span className="text-amber">Restaurants learn.</span>
        </h1>
        <p className="text-lg text-charcoal-muted max-w-xl mx-auto mb-10 leading-relaxed">
          MenuMind connects Austin food creators with the restaurants they cover —
          turning honest dish ratings into actionable insights and paid partnerships.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/creator"
            className="bg-charcoal text-cream px-7 py-3.5 rounded font-medium text-sm hover:bg-charcoal-light transition-colors"
          >
            I'm a Creator
          </Link>
          <Link
            to="/restaurant/login"
            className="bg-amber text-white px-7 py-3.5 rounded font-medium text-sm hover:bg-amber-dark transition-colors"
          >
            I'm a Restaurant
          </Link>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-5xl mx-auto px-4">
        <div className="border-t border-stone-200" />
      </div>

      {/* Creator features */}
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-amber font-semibold mb-3">For Creators</p>
            <h2 className="text-3xl font-semibold tracking-tight text-charcoal mb-4">
              Your food diary,<br />built for content.
            </h2>
            <p className="text-charcoal-muted mb-8 leading-relaxed">
              Log every visit, score every plate, and turn your honest opinions into Instagram-ready captions in seconds.
            </p>
            <div className="space-y-5">
              {FEATURES_CREATOR.map((f) => (
                <div key={f.title} className="flex gap-4">
                  <span className="text-xl shrink-0 mt-0.5">{f.icon}</span>
                  <div>
                    <p className="font-medium text-charcoal text-sm mb-0.5">{f.title}</p>
                    <p className="text-charcoal-muted text-sm">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/creator" className="inline-block mt-8 text-sm font-medium text-amber hover:text-amber-dark transition-colors">
              Start rating dishes →
            </Link>
          </div>
          <div className="bg-cream-warm border border-stone-200 rounded-lg p-6">
            <div className="space-y-3">
              {['Brisket (lb)', 'Jalapeño Cheddar Sausage', 'Spare Ribs'].map((dish, i) => {
                const scores = [93, 80, 87];
                return (
                  <div key={dish} className="bg-cream rounded p-4 border border-stone-100">
                    <div className="flex justify-between items-start mb-2">
                      <p className="font-medium text-charcoal text-sm">{dish}</p>
                      <span className="text-xs font-semibold text-amber">{scores[i]}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs text-charcoal-muted">
                      {['Vibe', 'Taste', 'Plating'].map((axis, j) => (
                        <div key={axis}>
                          <p className="mb-1">{axis}</p>
                          <div className="h-1 bg-stone-100 rounded-full">
                            <div className="h-full bg-amber rounded-full" style={{ width: `${[90, 100, 80][j]}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-5xl mx-auto px-4">
        <div className="border-t border-stone-200" />
      </div>

      {/* Restaurant features */}
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="bg-cream-warm border border-stone-200 rounded-lg p-6 order-2 md:order-1">
            <p className="text-xs text-charcoal-muted uppercase tracking-widest mb-4">Creator Visits · April 2026</p>
            {[
              { name: 'Jordan Reyes', handle: '@jtastemaker', followers: '128K', visits: 3 },
              { name: 'Sofía Delgado', handle: '@sofias_spoon', followers: '88K', visits: 2 },
              { name: 'Maya Chen', handle: '@mayaeats', followers: '42K', visits: 1 },
            ].map((c) => (
              <div key={c.handle} className="flex items-center justify-between py-3 border-b border-stone-100 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber text-white text-xs font-semibold flex items-center justify-center">
                    {c.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-charcoal">{c.name}</p>
                    <p className="text-xs text-charcoal-muted">{c.handle} · {c.followers} followers</p>
                  </div>
                </div>
                <span className="text-xs text-charcoal-muted">{c.visits} visit{c.visits > 1 ? 's' : ''}</span>
              </div>
            ))}
          </div>
          <div className="order-1 md:order-2">
            <p className="text-xs uppercase tracking-[0.2em] text-amber font-semibold mb-3">For Restaurants</p>
            <h2 className="text-3xl font-semibold tracking-tight text-charcoal mb-4">
              Know what creators<br />think of your menu.
            </h2>
            <p className="text-charcoal-muted mb-8 leading-relaxed">
              See which dishes are getting attention, which need work, and connect directly with creators who already love your food.
            </p>
            <div className="space-y-5">
              {FEATURES_RESTO.map((f) => (
                <div key={f.title} className="flex gap-4">
                  <span className="text-xl shrink-0 mt-0.5">{f.icon}</span>
                  <div>
                    <p className="font-medium text-charcoal text-sm mb-0.5">{f.title}</p>
                    <p className="text-charcoal-muted text-sm">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/restaurant/login" className="inline-block mt-8 text-sm font-medium text-amber hover:text-amber-dark transition-colors">
              Access dashboard →
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-stone-200">
        <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-sm font-semibold text-charcoal">
            Menu<span className="text-amber">Mind</span>
          </p>
          <p className="text-xs text-charcoal-muted">Austin, TX · 2026</p>
          <div className="flex gap-4 text-xs text-charcoal-muted">
            <Link to="/leaderboard" className="hover:text-charcoal">Leaderboard</Link>
            <Link to="/creator/profile" className="hover:text-charcoal">Creator Profiles</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

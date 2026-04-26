import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const TEST_ACCOUNTS = [
  { email: 'owner@franklin.com', password: 'bbq', restaurantId: 'franklin' },
  { email: 'owner@uchi.com', password: 'sushi', restaurantId: 'uchi' },
];

export default function RestaurantLogin({ onLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    setTimeout(() => {
      const account = TEST_ACCOUNTS.find(a => a.email === email && a.password === password);
      if (account) {
        onLogin(account.restaurantId);
        navigate('/restaurant/dashboard');
      } else {
        setError('Invalid credentials. Try owner@franklin.com / bbq');
        setLoading(false);
      }
    }, 600);
  }

  return (
    <div className="max-w-sm mx-auto px-4 py-20">
      <div className="text-center mb-10">
        <Link to="/" className="text-2xl font-semibold tracking-tight text-charcoal">
          Menu<span className="text-amber">Mind</span>
        </Link>
        <p className="text-charcoal-muted text-sm mt-2">Restaurant Dashboard</p>
      </div>

      <div className="border border-stone-200 rounded-lg p-8">
        <h1 className="text-xl font-semibold text-charcoal mb-1">Sign in</h1>
        <p className="text-sm text-charcoal-muted mb-6">Access your creator analytics and collab tools.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-charcoal-muted uppercase tracking-widest mb-1.5">Email</label>
            <input
              type="email"
              className="w-full border border-stone-200 rounded px-3 py-2.5 text-sm text-charcoal bg-cream focus:outline-none focus:border-amber"
              placeholder="owner@franklin.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-charcoal-muted uppercase tracking-widest mb-1.5">Password</label>
            <input
              type="password"
              className="w-full border border-stone-200 rounded px-3 py-2.5 text-sm text-charcoal bg-cream focus:outline-none focus:border-amber"
              placeholder="••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="text-xs text-red-500">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-charcoal text-cream rounded py-3 text-sm font-medium hover:bg-charcoal-light transition-colors disabled:opacity-50"
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-stone-100">
          <p className="text-xs text-charcoal-muted font-medium mb-2">Test credentials</p>
          <div className="space-y-1 text-xs text-charcoal-muted">
            <p className="font-mono bg-stone-50 px-2 py-1 rounded">owner@franklin.com / bbq</p>
            <p className="font-mono bg-stone-50 px-2 py-1 rounded">owner@uchi.com / sushi</p>
          </div>
        </div>
      </div>

      <p className="text-center mt-6 text-xs text-charcoal-muted">
        Food creator?{' '}
        <Link to="/creator" className="text-amber hover:text-amber-dark">Start here →</Link>
      </p>
    </div>
  );
}

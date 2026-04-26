import { Link, useLocation } from 'react-router-dom';

export default function Nav() {
  const { pathname } = useLocation();
  const isRestaurant = pathname.startsWith('/restaurant');

  return (
    <nav className="border-b border-stone-200 bg-cream sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="text-charcoal font-semibold tracking-tight text-lg">
          Menu<span className="text-amber">Mind</span>
        </Link>
        <div className="flex items-center gap-6 text-sm text-charcoal-muted">
          {!isRestaurant ? (
            <>
              <Link to="/creator" className="hover:text-charcoal transition-colors">Check In</Link>
              <Link to="/creator/profile" className="hover:text-charcoal transition-colors">Profile</Link>
              <Link to="/leaderboard" className="hover:text-charcoal transition-colors">Leaderboard</Link>
              <Link to="/restaurant/login" className="border border-charcoal-light text-charcoal px-3 py-1.5 rounded hover:bg-charcoal hover:text-cream transition-colors">
                Restaurant
              </Link>
            </>
          ) : (
            <>
              <Link to="/restaurant/dashboard" className="hover:text-charcoal transition-colors">Dashboard</Link>
              <Link to="/restaurant/collab" className="hover:text-charcoal transition-colors">Collabs</Link>
              <Link to="/" className="text-amber hover:text-amber-dark transition-colors">← Creator Side</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

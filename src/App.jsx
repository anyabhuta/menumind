import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Nav from './components/Nav';
import Landing from './pages/Landing';
import Creator from './pages/Creator';
import CreatorProfile from './pages/CreatorProfile';
import Leaderboard from './pages/Leaderboard';
import RestaurantLogin from './pages/RestaurantLogin';
import RestaurantDashboard from './pages/RestaurantDashboard';
import RestaurantCollab from './pages/RestaurantCollab';

function ProtectedRestaurant({ children, restaurantId }) {
  if (!restaurantId) return <Navigate to="/restaurant/login" replace />;
  return children;
}

export default function App() {
  const [restaurantId, setRestaurantId] = useState(() => {
    return sessionStorage.getItem('mm_resto') || null;
  });

  function handleLogin(id) {
    sessionStorage.setItem('mm_resto', id);
    setRestaurantId(id);
  }

  function handleLogout() {
    sessionStorage.removeItem('mm_resto');
    setRestaurantId(null);
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-cream">
        <Nav />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/creator" element={<Creator />} />
          <Route path="/creator/profile" element={<CreatorProfile />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/restaurant/login" element={<RestaurantLogin onLogin={handleLogin} />} />
          <Route
            path="/restaurant/dashboard"
            element={
              <ProtectedRestaurant restaurantId={restaurantId}>
                <RestaurantDashboard restaurantId={restaurantId} onLogout={handleLogout} />
              </ProtectedRestaurant>
            }
          />
          <Route
            path="/restaurant/collab"
            element={
              <ProtectedRestaurant restaurantId={restaurantId}>
                <RestaurantCollab restaurantId={restaurantId} />
              </ProtectedRestaurant>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

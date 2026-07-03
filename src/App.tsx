/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './lib/firebase';
import { useStore } from './store';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { Checkout } from './pages/Checkout';
import { Affiliate } from './pages/Affiliate';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { BuyerProtection } from './pages/BuyerProtection';
import { OrderTracking } from './pages/OrderTracking';
import { Compare } from './pages/Compare';
import { Wishlist } from './pages/Wishlist';
import { Orders } from './pages/Orders';

export default function App() {
  const login = useStore(state => state.login);
  const logout = useStore(state => state.logout);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        login({
          uid: user.uid,
          name: user.displayName || user.email?.split('@')[0] || 'User',
          email: user.email || '',
          photoURL: user.photoURL || undefined,
        });
      } else {
        logout();
      }
    });
    return () => unsubscribe();
  }, [login, logout]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes without Layout */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Main Routes with Layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop />} />
          <Route path="compare" element={<Compare />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="affiliate" element={<Affiliate />} />
          <Route path="buyer-protection" element={<BuyerProtection />} />
          <Route path="track-order" element={<OrderTracking />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="orders" element={<Orders />} />
          {/* Fallback for account/etc */}
          <Route path="*" element={
            <div className="container mx-auto py-24 text-center">
              <h1 className="text-3xl font-bold mb-4">Coming Soon</h1>
              <p className="text-gray-500">This feature is not yet implemented.</p>
            </div>
          } />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}


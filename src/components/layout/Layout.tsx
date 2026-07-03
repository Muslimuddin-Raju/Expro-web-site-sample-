import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { useFirestoreSync } from '../../lib/useFirestoreSync';
import { CartDrawer } from '../cart/CartDrawer';
import { useStore } from '../../store';

export function Layout() {
  useFirestoreSync();
  const compareList = useStore(state => state.compareList);

  return (
    <div className="flex min-h-screen flex-col font-sans">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      
      {compareList.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-40 p-4 transform translate-y-0 transition-transform">
          <div className="container mx-auto flex items-center justify-between">
            <div>
              <p className="font-bold text-gray-900">{compareList.length} items selected to compare</p>
              <p className="text-sm text-gray-500">You can compare up to 4 items.</p>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => useStore.getState().clearCompare()}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                Clear
              </button>
              <Link 
                to="/compare"
                className="px-6 py-2 bg-[#ff6a00] hover:bg-[#e65c00] text-white rounded-full font-medium"
              >
                Compare Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

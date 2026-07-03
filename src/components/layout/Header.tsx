import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, Menu, MapPin, Zap, X, UserCircle, TrendingUp } from 'lucide-react';
import { useStore, getCartCount } from '../../store';
import { CurrencySwitcher } from './CurrencySwitcher';
import { logoutUser } from '../../lib/firebase';
import { categories } from '../../data';
import { cn } from '../../lib/utils';

export function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileSearchFocused, setIsMobileSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const mobileSearchContainerRef = useRef<HTMLDivElement>(null);
  const cart = useStore(state => state.cart);
  const user = useStore(state => state.user);
  const logout = useStore(state => state.logout);
  const handleLogout = async () => {
    try {
      await logoutUser();
      logout();
    } catch(err) {
      console.error(err);
    }
  };
  const cartCount = getCartCount(cart);
  const navigate = useNavigate();

  const trendingSearches = [
    "Wireless Earbuds",
    "Smart Watch",
    "Mechanical Keyboard",
    "Laptop Stand",
    "Gaming Mouse"
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
      if (mobileSearchContainerRef.current && !mobileSearchContainerRef.current.contains(event.target as Node)) {
        setIsMobileSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setIsSearchFocused(false);
      setIsMobileSearchFocused(false);
    }
  };

  const handleTrendingSearch = (term: string) => {
    setSearchQuery(term);
    navigate(`/shop?search=${encodeURIComponent(term)}`);
    setIsSearchFocused(false);
    setIsMobileSearchFocused(false);
  };

  return (
    <header className="w-full relative z-50">
      {/* Top Nav */}
      <div className="bg-[#131921] text-white flex items-center px-4 py-2 gap-4 h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center mt-1 border border-transparent hover:border-white rounded-sm p-1 shrink-0">
          <span className="font-bold text-2xl tracking-tighter">Expro</span>
          <span className="text-[#ff6a00] text-xs font-bold leading-3 -mt-3 ml-0.5">.com</span>
        </Link>

        {/* Deliver to */}
        <div className="hidden sm:flex items-center border border-transparent hover:border-white rounded-sm p-1 cursor-pointer shrink-0">
          <MapPin className="h-4 w-4 mt-2 mr-1 opacity-80" />
          <div className="flex flex-col leading-tight">
            <span className="text-[11px] text-gray-300">Ship to</span>
            <span className="text-[13px] font-bold">Global</span>
          </div>
        </div>

        {/* Search */}
        <div ref={searchContainerRef} className="flex-1 hidden md:flex relative ml-2">
          <div className="flex flex-1 h-10 rounded-full overflow-hidden bg-white focus-within:ring-2 focus-within:ring-[#ff6a00]">
            <select className="bg-gray-100 border-r border-gray-300 text-gray-700 text-xs px-2 outline-none w-auto max-w-[50px] lg:max-w-[auto]">
              <option>All</option>
            </select>
            <form onSubmit={handleSearch} className="flex-1 flex">
              <input 
                type="text" 
                placeholder="Search products, suppliers, factory direct..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                className="flex-1 text-black px-4 outline-none text-sm"
              />
              <button type="submit" className="bg-[#ff6a00] hover:bg-[#e65c00] px-6 flex items-center justify-center text-white transition-colors cursor-pointer">
                <Search className="h-5 w-5" />
              </button>
            </form>
          </div>

          {/* Trending Searches Dropdown */}
          {isSearchFocused && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-md shadow-xl border border-gray-200 z-50 overflow-hidden">
              <div className="p-3 border-b border-gray-100 flex items-center gap-2 text-gray-800">
                <TrendingUp className="h-4 w-4 text-[#ff6a00]" />
                <span className="font-bold text-sm">Trending Searches</span>
              </div>
              <ul className="py-2 text-gray-700">
                {trendingSearches.map((term, index) => (
                  <li key={index}>
                    <button
                      type="button"
                      onMouseDown={(e) => { e.preventDefault(); handleTrendingSearch(term); }}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center"
                    >
                      <Search className="h-3 w-3 mr-3 text-gray-400" />
                      {term}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Currency Switcher */}
        <div className="hidden md:flex items-center ml-2 mr-1">
          <CurrencySwitcher />
        </div>

        {/* Account & Lists */}
        {user ? (
          <div className="hidden lg:flex flex-col border border-transparent hover:border-white rounded-sm p-1 leading-tight whitespace-nowrap shrink-0 ml-2 group relative">
            <span className="text-[11px]">Hello, {user.name}</span>
            <span className="text-[13px] font-bold flex items-center gap-1">Account & Lists</span>
            <div className="absolute top-full right-0 mt-2 w-48 bg-white text-gray-900 rounded-md shadow-lg hidden group-hover:block z-50">
              <div className="py-2">
                <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-gray-700">
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        ) : (
          <Link to="/login" className="hidden lg:flex flex-col border border-transparent hover:border-white rounded-sm p-1 leading-tight whitespace-nowrap shrink-0 ml-2">
            <span className="text-[11px]">Welcome</span>
            <span className="text-[13px] font-bold">Sign in / Register</span>
          </Link>
        )}

        {/* Returns & Orders */}
        <Link to="/orders" className="hidden lg:flex flex-col border border-transparent hover:border-white rounded-sm p-1 leading-tight whitespace-nowrap shrink-0">
          <span className="text-[11px]">Returns</span>
          <span className="text-[13px] font-bold">& Orders</span>
        </Link>

        {/* Wishlist */}
        <Link to="/wishlist" className="hidden lg:flex flex-col border border-transparent hover:border-white rounded-sm p-1 leading-tight whitespace-nowrap shrink-0">
          <span className="text-[11px]">Your</span>
          <span className="text-[13px] font-bold">Wishlist</span>
        </Link>

        {/* Cart */}
        <Link to="/checkout" className="flex items-end border border-transparent hover:border-white rounded-sm p-1 relative shrink-0">
          <div className="relative flex items-end">
            <ShoppingCart className="h-8 w-8" strokeWidth={1.5} />
            <span className="absolute top-0 left-[14px] text-[#ff6a00] font-bold text-sm w-4 text-center">{cartCount}</span>
          </div>
          <span className="text-[13px] font-bold hidden sm:block mb-1">Cart</span>
        </Link>
      </div>

      {/* Mobile Search */}
      <div ref={mobileSearchContainerRef} className="md:hidden bg-[#131921] px-4 pb-2 relative">
         <div className="flex h-10 rounded-full overflow-hidden bg-white relative z-10 focus-within:ring-2 focus-within:ring-[#ff6a00]">
           <form onSubmit={handleSearch} className="flex flex-1">
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsMobileSearchFocused(true)}
                className="flex-1 text-black px-4 outline-none text-sm"
              />
              <button type="submit" className="bg-[#ff6a00] hover:bg-[#e65c00] px-5 flex items-center justify-center text-white cursor-pointer">
                <Search className="h-5 w-5" />
              </button>
            </form>
          </div>
          {/* Trending Searches Dropdown - Mobile */}
          {isMobileSearchFocused && (
            <div className="absolute top-12 left-4 right-4 bg-white rounded-md shadow-2xl border border-gray-200 z-50 overflow-hidden">
              <div className="p-3 border-b border-gray-100 flex items-center gap-2 text-gray-800">
                <TrendingUp className="h-4 w-4 text-[#ff6a00]" />
                <span className="font-bold text-sm">Trending Searches</span>
              </div>
              <ul className="py-2 text-gray-700">
                {trendingSearches.map((term, index) => (
                  <li key={index}>
                    <button
                      type="button"
                      onMouseDown={(e) => { e.preventDefault(); handleTrendingSearch(term); }}
                      className="w-full text-left px-4 py-3 text-sm hover:bg-gray-50 flex items-center"
                    >
                      <Search className="h-4 w-4 mr-3 text-gray-400" />
                      {term}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
      </div>

      {/* Sub Nav */}
      <div className="bg-[#232f3e] text-white text-[13px] font-medium flex items-center px-2 py-1 gap-4 overflow-x-auto hide-scrollbar whitespace-nowrap border-b border-gray-800">
        <button 
          onClick={() => setIsMenuOpen(true)}
          className="flex items-center gap-1 border border-transparent hover:border-white rounded-sm px-2 py-1 cursor-pointer font-bold"
        >
          <Menu className="h-5 w-5" /> All Categories
        </button>
        <Link to="/shop?filter=deals" className="border border-transparent hover:border-white rounded-sm px-2 py-1 text-[#ff6a00] font-bold flex items-center gap-1">
          <Zap className="h-4 w-4 fill-current" /> Super Deals
        </Link>
        <Link to="/shop?sort=rating" className="border border-transparent hover:border-white rounded-sm px-2 py-1">Top Ranking</Link>
        <Link to="/shop" className="border border-transparent hover:border-white rounded-sm px-2 py-1">Global Suppliers</Link>
        <Link to="/buyer-protection" className="border border-transparent hover:border-white rounded-sm px-2 py-1">Buyer Protection</Link>
        <Link to="/track-order" className="border border-transparent hover:border-white rounded-sm px-2 py-1">Track Order</Link>
        <Link to="/affiliate" className="border border-transparent hover:border-white rounded-sm px-2 py-1">Affiliate Program</Link>
      </div>

      {/* Sidebar Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[100] flex">
          <div className="fixed inset-0 bg-black/70 transition-opacity" onClick={() => setIsMenuOpen(false)}></div>
          <div className="relative w-80 max-w-[80%] bg-white h-full shadow-2xl flex flex-col z-10 overflow-hidden transform transition-transform">
            <div className="bg-[#232f3e] text-white p-4 font-bold text-lg flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserCircle className="h-7 w-7" />
                <span>{user ? `Hello, ${user.name}` : 'Hello, Sign in'}</span>
              </div>
              <button onClick={() => setIsMenuOpen(false)} className="hover:text-gray-300">
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-4">
              <h3 className="font-bold text-gray-900 px-6 mb-3 text-lg">Shop by Category</h3>
              <ul className="flex flex-col">
                {categories.map(cat => (
                  <li key={cat.id}>
                    <Link 
                      to={`/shop?category=${cat.slug}`} 
                      className="block px-6 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-[#ff6a00] font-medium" 
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/shop" className="block px-6 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-[#ff6a00] font-medium" onClick={() => setIsMenuOpen(false)}>
                    View All Products
                  </Link>
                </li>
              </ul>
              
              <div className="border-t border-gray-200 mt-4 pt-4">
                <h3 className="font-bold text-gray-900 px-6 mb-3 text-lg">Help & Settings</h3>
                <ul className="flex flex-col">
                  <li>
                    {user ? (
                      <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="w-full text-left block px-6 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-[#ff6a00] font-medium">
                        Sign Out
                      </button>
                    ) : (
                      <Link to="/login" className="block px-6 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-[#ff6a00] font-medium" onClick={() => setIsMenuOpen(false)}>
                        Your Account
                      </Link>
                    )}
                  </li>
                  <li>
                    <Link to="#" className="block w-full text-left px-6 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-[#ff6a00] font-medium" onClick={() => setIsMenuOpen(false)}>
                      Customer Service
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

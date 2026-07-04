import { Price } from '../components/ui/Price';
import React from 'react';
import { Link } from 'react-router-dom';
import { products, categories } from '../data';
import { ProductCard } from '../components/product/ProductCard';
import { Clock, Zap, Globe, Package, ShieldCheck, Menu } from 'lucide-react';
import { useStore } from '../store';

export function Home() {
  const categoriesList = categories;
  const superDeals = products.filter(p => p.originalPrice).slice(0, 5);
  const user = useStore(state => state.user);
  
  return (
    <div className="bg-[#f2f2f2] min-h-screen pb-10">
      {/* Top Banner AliExpress Style */}
      <div className="bg-[#ff6a00] text-white text-center py-2 text-sm font-bold flex items-center justify-center gap-2">
        <Zap className="h-4 w-4" />
        Super Deals! Up to 70% off. <Link to="/shop" className="underline hover:text-gray-200">Shop Now</Link>
      </div>

      {/* Hero Banner Area */}
      <div className="relative max-w-[1500px] mx-auto">
        <div className="absolute top-0 left-0 w-full h-[400px] bg-gradient-to-b from-transparent to-[#f2f2f2] z-10 pointer-events-none"></div>
        <img 
          src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=2000" 
          alt="Hero banner" 
          className="w-full h-[300px] sm:h-[400px] md:h-[600px] object-cover [mask-image:linear-gradient(to_bottom,rgba(0,0,0,1)_50%,rgba(0,0,0,0)_100%)]"
        />

        {/* Categories Sidebar & Content Overlap (AliExpress style) */}
        <div className="relative z-20 px-4 sm:px-6 lg:px-8 -mt-32 sm:-mt-48 md:-mt-80 max-w-[1500px] mx-auto flex gap-6">
          
          {/* Left Sidebar Menu (AliExpress/Alibaba style) - Desktop only */}
          <div className="hidden lg:flex flex-col w-[250px] bg-white rounded-lg shadow-md h-[400px] overflow-hidden shrink-0">
            <div className="bg-[#232f3e] text-white py-3 px-4 font-bold flex items-center gap-2">
              <Menu className="h-5 w-5" /> Categories
            </div>
            <div className="flex-1 overflow-y-auto py-2">
              {categoriesList.map(category => (
                <Link key={category.id} to={`/shop?category=${category.slug}`} className="flex items-center px-4 py-2.5 hover:bg-gray-100 text-gray-700 text-sm font-medium transition-colors">
                  {category.name}
                </Link>
              ))}
              <Link to="/shop?sort=rating" className="flex items-center px-4 py-2.5 hover:bg-gray-100 text-gray-700 text-sm font-medium transition-colors">
                Top Ranking
              </Link>
              <Link to="/shop?filter=deals" className="flex items-center px-4 py-2.5 hover:bg-gray-100 text-[#ff6a00] text-sm font-bold transition-colors">
                Super Deals
              </Link>
              <Link to="/shop?sort=newest" className="flex items-center px-4 py-2.5 hover:bg-gray-100 text-gray-700 text-sm font-medium transition-colors">
                New Arrivals
              </Link>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            
            {/* A sample 4-grid card */}
            <div className="bg-white p-4 flex flex-col h-[400px] rounded-lg shadow-sm">
               <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-3">Top Picks for You</h2>
               <div className="grid grid-cols-2 gap-2 flex-1 mb-4">
                 {products.slice(4, 8).map(p => (
                   <Link to={`/product/${p.id}`} key={p.id} className="flex flex-col gap-1 cursor-pointer">
                     <div className="h-24 w-full bg-gray-50 flex items-center justify-center overflow-hidden p-1 rounded-md">
                       <img src={p.images[0]} alt={p.name} className="max-h-full object-contain mix-blend-multiply" />
                     </div>
                     <span className="text-xs text-gray-600 line-clamp-1">{p.name}</span>
                   </Link>
                 ))}
               </div>
               <Link to="/shop" className="text-[#007185] hover:text-[#ff6a00] hover:underline text-sm font-medium transition-colors">
                  See more
                </Link>
            </div>
            
            {/* Flash Deals / Super Deals (AliExpress style) */}
            <div className="bg-white p-4 flex flex-col h-[400px] rounded-lg shadow-sm border-t-4 border-[#ff6a00]">
               <div className="flex items-center justify-between mb-3">
                 <h2 className="text-lg md:text-xl font-bold text-gray-900 flex items-center gap-1">
                   <Zap className="text-[#ff6a00] h-5 w-5 fill-current" /> Super Deals
                 </h2>
                 <div className="bg-red-100 text-red-600 px-2 py-0.5 rounded text-xs font-bold flex items-center gap-1">
                   <Clock className="h-3 w-3" /> Ends in 05:42:10
                 </div>
               </div>
               <Link to="/shop" className="flex-1 mb-4 overflow-hidden rounded-md relative group">
                  <img src={superDeals[0]?.images[0] || products[2].images[0]} alt="Deal" className="w-full h-full object-contain bg-gray-50 mix-blend-multiply group-hover:scale-105 transition-transform" />
                  {superDeals[0]?.originalPrice && (
                    <div className="absolute bottom-2 left-2 bg-[#ff6a00] text-white px-2 py-1 rounded-full text-xs font-bold shadow-sm">
                       -{Math.round((1 - superDeals[0].price / superDeals[0].originalPrice) * 100)}%
                    </div>
                  )}
                </Link>
                <div className="flex items-baseline gap-2 mb-2">
                  <Price amount={superDeals[0]?.price || 0} className="text-xl font-bold text-[#ff6a00]" />
                  <span className="text-sm text-gray-400 line-through">${superDeals[0]?.originalPrice}</span>
                </div>
                <Link to="/shop?filter=deals" className="text-[#007185] hover:text-[#ff6a00] hover:underline text-sm font-medium transition-colors">
                  View all deals
                </Link>
            </div>

            {/* Secure Checkout / Global Shipping (Alibaba style) */}
            <div className="bg-white p-4 flex flex-col h-[400px] rounded-lg shadow-sm">
              <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-3">Welcome to Expro</h2>
              <div className="flex-1 mb-4 flex items-center justify-center bg-blue-50/50 rounded-lg border border-blue-100 p-4">
                 <div className="text-center w-full">
                   <div className="flex justify-center gap-4 mb-6">
                      <div className="flex flex-col items-center gap-1 text-blue-700">
                        <Globe className="h-8 w-8" />
                        <span className="text-xs font-medium">Global</span>
                      </div>
                      <div className="flex flex-col items-center gap-1 text-blue-700">
                        <Package className="h-8 w-8" />
                        <span className="text-xs font-medium">Fast Ship</span>
                      </div>
                      <div className="flex flex-col items-center gap-1 text-blue-700">
                        <ShieldCheck className="h-8 w-8" />
                        <span className="text-xs font-medium">Secure</span>
                      </div>
                   </div>
                   {user ? (
                     <div className="mt-4">
                       <p className="text-sm text-gray-600 mb-2 font-medium">Hello, {user.name}!</p>
                       <p className="text-xs text-gray-500 mb-4">Enjoy your personalized shopping experience.</p>
                       <Link to="/shop" className="block w-full bg-[#ff6a00] hover:bg-[#e65c00] text-white rounded-full py-2.5 font-bold shadow-sm transition-colors text-sm text-center mb-2">
                         Continue Shopping
                       </Link>
                     </div>
                   ) : (
                     <>
                       <p className="text-sm text-gray-600 mb-4 font-medium">Sign in for personalized recommendations</p>
                       <Link to="/login" className="block w-full bg-[#ff6a00] hover:bg-[#e65c00] text-white rounded-full py-2.5 font-bold shadow-sm transition-colors text-sm text-center mb-2">
                         Sign In
                       </Link>
                       <Link to="/register" className="block w-full bg-white hover:bg-gray-50 text-[#ff6a00] border border-[#ff6a00] rounded-full py-2.5 font-bold shadow-sm transition-colors text-sm text-center cursor-pointer">
                         Register
                       </Link>
                     </>
                   )}
                 </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Horizontal Product Scrollers */}
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-6 z-20 relative">
        
        {/* Row 1 - Super Deals List */}
        <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-end gap-4 mb-4">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 flex items-center gap-2">
              Weekly Deals
            </h2>
            <Link to="/shop?filter=deals" className="text-[#007185] hover:text-[#ff6a00] hover:underline text-sm font-medium">
              View more
            </Link>
          </div>
          <div className="flex overflow-x-auto gap-4 sm:gap-6 hide-scrollbar pb-4 snap-x">
            {superDeals.map(product => (
              <div key={product.id} className="min-w-[160px] max-w-[160px] sm:min-w-[200px] sm:max-w-[200px] snap-start">
                <Link to={`/product/${product.id}`} className="group flex flex-col gap-2 cursor-pointer relative">
                  <div className="aspect-square bg-gray-50 rounded-lg p-2 flex items-center justify-center overflow-hidden mix-blend-multiply relative">
                    <img src={product.images[0]} alt={product.name} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300" />
                    {product.originalPrice && (
                      <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded">
                        -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                      </span>
                    )}
                  </div>
                  <Price amount={product.price} className="text-lg font-bold text-red-600" />
                  <div className="text-sm line-clamp-2 text-gray-900 group-hover:text-[#ff6a00] leading-tight">{product.name}</div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 */}
        <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-end gap-4 mb-4">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">Electronics Factory Direct</h2>
            <Link to="/shop?category=electronics" className="text-[#007185] hover:text-[#ff6a00] hover:underline text-sm font-medium">
              Shop now
            </Link>
          </div>
          <div className="flex overflow-x-auto gap-4 sm:gap-6 hide-scrollbar pb-4 snap-x">
            {products.filter(p => p.category === 'electronics').map(product => (
              <div key={product.id} className="min-w-[160px] max-w-[160px] sm:min-w-[200px] sm:max-w-[200px] snap-start">
                <Link to={`/product/${product.id}`} className="group flex flex-col gap-2 cursor-pointer">
                  <div className="aspect-square bg-gray-50 rounded-lg p-2 flex items-center justify-center overflow-hidden mix-blend-multiply border border-transparent group-hover:border-orange-200 transition-colors">
                    <img src={product.images[0]} alt={product.name} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <Price amount={product.price} className="font-bold text-gray-900" />
                  <div className="text-sm line-clamp-2 text-gray-600 group-hover:text-[#ff6a00] leading-tight">{product.name}</div>
                  <div className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                     <span className="bg-gray-200 px-1 rounded text-gray-600">{product.stock}+ sold</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
        
        {/* Row 3 */}
        <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-end gap-4 mb-4">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">Discover Home & Living</h2>
            <Link to="/shop?category=home-living" className="text-[#007185] hover:text-[#ff6a00] hover:underline text-sm font-medium">
              Shop now
            </Link>
          </div>
          <div className="flex overflow-x-auto gap-4 sm:gap-6 hide-scrollbar pb-4 snap-x">
            {products.filter(p => p.category === 'home-living').map(product => (
              <div key={product.id} className="min-w-[160px] max-w-[160px] sm:min-w-[200px] sm:max-w-[200px] snap-start">
                <Link to={`/product/${product.id}`} className="group flex flex-col gap-2 cursor-pointer">
                  <div className="aspect-square bg-gray-50 rounded-lg p-2 flex items-center justify-center overflow-hidden mix-blend-multiply border border-transparent group-hover:border-orange-200 transition-colors">
                    <img src={product.images[0]} alt={product.name} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <Price amount={product.price} className="font-bold text-gray-900" />
                  <div className="text-sm line-clamp-2 text-gray-600 group-hover:text-[#ff6a00] leading-tight">{product.name}</div>
                </Link>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

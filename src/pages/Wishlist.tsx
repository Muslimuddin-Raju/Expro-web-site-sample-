import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../store';
import { products } from '../data';
import { Heart, Trash2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Price } from '../components/ui/Price';
import { ProductCard } from '../components/product/ProductCard';

export function Wishlist() {
  const wishlist = useStore(state => state.wishlist);
  const clearWishlist = useStore(state => state.clearWishlist);

  const wishlistProducts = wishlist.map(id => products.find(p => p.id === id)).filter(Boolean) as typeof products;

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-red-500 fill-current" />
            <h1 className="text-3xl font-bold text-gray-900">Your Wishlist</h1>
          </div>
          {wishlistProducts.length > 0 && (
            <Button variant="outline" onClick={clearWishlist} className="text-red-600 border-red-200 hover:bg-red-50">
              <Trash2 className="w-4 h-4 mr-2" />
              Clear Wishlist
            </Button>
          )}
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
            <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
            <p className="text-gray-500 mb-8">Save items you love to your wishlist to review them later.</p>
            <Link to="/shop">
              <Button className="bg-[#ff6a00] hover:bg-[#e65c00]">Continue Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlistProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

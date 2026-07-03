import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { products } from '../data';
import { X, Check, Star } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Price } from '../components/ui/Price';

export function Compare() {
  const compareList = useStore(state => state.compareList);
  const toggleCompare = useStore(state => state.toggleCompare);
  const clearCompare = useStore(state => state.clearCompare);
  const addToCart = useStore(state => state.addToCart);
  const navigate = useNavigate();

  const compareProducts = compareList.map(id => products.find(p => p.id === id)).filter(Boolean) as typeof products;

  if (compareProducts.length === 0) {
    return (
      <div className="bg-gray-50 min-h-screen py-12">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Product Comparison</h1>
          <p className="text-gray-500 mb-8">You haven't selected any products to compare.</p>
          <Button onClick={() => navigate('/shop')}>Go to Shop</Button>
        </div>
      </div>
    );
  }

  // Collect all unique feature keys and specs keys
  const allFeatures = new Set<string>();
  const allSpecsKeys = new Set<string>();
  
  compareProducts.forEach(p => {
    if (p.features) {
      p.features.forEach(f => allFeatures.add(f));
    }
    if (p.specifications) {
      Object.keys(p.specifications).forEach(k => allSpecsKeys.add(k));
    }
  });

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Compare Products</h1>
          <Button variant="outline" onClick={clearCompare} className="text-red-600 border-red-200 hover:bg-red-50">
            Clear All
          </Button>
        </div>

        <div className="overflow-x-auto pb-8">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr>
                <th className="p-4 border-b border-gray-200 w-48 bg-gray-50">
                  <span className="font-semibold text-gray-900">Product</span>
                </th>
                {compareProducts.map(product => (
                  <th key={product.id} className="p-4 border-b border-gray-200 align-top min-w-[250px] w-[250px]">
                    <div className="relative">
                      <button 
                        onClick={() => toggleCompare(product.id)}
                        className="absolute -top-2 -right-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full p-1"
                      >
                        <X className="h-4 w-4" />
                      </button>
                      <Link to={`/product/${product.id}`} className="block mb-2 text-center h-40 flex items-center justify-center p-2 bg-gray-50 rounded">
                        <img src={product.images[0]} alt={product.name} className="max-h-full max-w-full object-contain mix-blend-multiply" />
                      </Link>
                      <Link to={`/product/${product.id}`} className="block font-medium text-gray-900 hover:text-[#ff6a00] line-clamp-2 mb-1">
                        {product.name}
                      </Link>
                      <p className="text-sm text-gray-500 mb-2">{product.brand}</p>
                      <div className="flex items-baseline gap-1 mb-4">
                        <span className="text-lg font-bold text-gray-900"><Price amount={product.price} /></span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-400 line-through"><Price amount={product.originalPrice} /></span>
                        )}
                      </div>
                      <Button 
                        className="w-full bg-[#ff6a00] hover:bg-[#e65c00] text-white"
                        onClick={() => addToCart(product, 1, product.colors?.[0], product.sizes?.[0])}
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </th>
                ))}
                {/* Empty columns to keep it neat if less than 4 products */}
                {Array.from({ length: Math.max(0, 4 - compareProducts.length) }).map((_, i) => (
                  <th key={`empty-${i}`} className="p-4 border-b border-gray-200 min-w-[250px] w-[250px] bg-gray-50/50"></th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Rating */}
              <tr className="border-b border-gray-100">
                <td className="p-4 font-medium text-gray-900 bg-gray-50">Rating</td>
                {compareProducts.map(product => (
                  <td key={product.id} className="p-4 text-gray-700">
                    <div className="flex items-center gap-1">
                      <span className="font-bold">{product.rating}</span>
                      <Star className="h-4 w-4 text-[#ffa41c] fill-current" />
                      <span className="text-sm text-gray-500">({product.reviewsCount})</span>
                    </div>
                  </td>
                ))}
                {Array.from({ length: Math.max(0, 4 - compareProducts.length) }).map((_, i) => (
                  <td key={`empty-rating-${i}`} className="p-4 border-b border-gray-100 bg-gray-50/50"></td>
                ))}
              </tr>

              {/* Stock */}
              <tr className="border-b border-gray-100">
                <td className="p-4 font-medium text-gray-900 bg-gray-50">Availability</td>
                {compareProducts.map(product => (
                  <td key={product.id} className="p-4">
                    {product.stock > 0 ? (
                      <span className="text-green-600 font-medium">In Stock</span>
                    ) : (
                      <span className="text-red-600 font-medium">Out of Stock</span>
                    )}
                  </td>
                ))}
                {Array.from({ length: Math.max(0, 4 - compareProducts.length) }).map((_, i) => (
                  <td key={`empty-stock-${i}`} className="p-4 border-b border-gray-100 bg-gray-50/50"></td>
                ))}
              </tr>

              {/* Specs Header */}
              {allSpecsKeys.size > 0 && (
                <tr>
                  <td colSpan={5} className="p-4 font-bold text-gray-900 bg-gray-100 uppercase tracking-wider text-sm mt-4">
                    Specifications
                  </td>
                </tr>
              )}
              {Array.from(allSpecsKeys).map((specKey) => (
                <tr key={specKey} className="border-b border-gray-100">
                  <td className="p-4 font-medium text-gray-900 bg-gray-50">{specKey}</td>
                  {compareProducts.map(product => (
                    <td key={product.id} className="p-4 text-gray-700">
                      {product.specifications?.[specKey] || '-'}
                    </td>
                  ))}
                  {Array.from({ length: Math.max(0, 4 - compareProducts.length) }).map((_, i) => (
                    <td key={`empty-spec-${specKey}-${i}`} className="p-4 border-b border-gray-100 bg-gray-50/50"></td>
                  ))}
                </tr>
              ))}

              {/* Features Header */}
              {allFeatures.size > 0 && (
                <tr>
                  <td colSpan={5} className="p-4 font-bold text-gray-900 bg-gray-100 uppercase tracking-wider text-sm mt-4">
                    Features
                  </td>
                </tr>
              )}
              {Array.from(allFeatures).map((feature) => (
                <tr key={feature} className="border-b border-gray-100">
                  <td className="p-4 font-medium text-gray-900 bg-gray-50">{feature}</td>
                  {compareProducts.map(product => (
                    <td key={product.id} className="p-4 text-gray-700">
                      {product.features?.includes(feature) ? (
                        <Check className="h-5 w-5 text-green-500" />
                      ) : (
                        '-'
                      )}
                    </td>
                  ))}
                  {Array.from({ length: Math.max(0, 4 - compareProducts.length) }).map((_, i) => (
                    <td key={`empty-feature-${feature}-${i}`} className="p-4 border-b border-gray-100 bg-gray-50/50"></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

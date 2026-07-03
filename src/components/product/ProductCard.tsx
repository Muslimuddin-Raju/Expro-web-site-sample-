import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart } from 'lucide-react';
import { Product } from '../../types';
import { Price } from '../ui/Price';
import { useStore } from '../../store';
import { Button } from '../ui/Button';

interface ProductCardProps {
  key?: React.Key;
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addToCart = useStore(state => state.addToCart);
  const compareList = useStore(state => state.compareList);
  const toggleCompare = useStore(state => state.toggleCompare);
  const wishlist = useStore(state => state.wishlist);
  const toggleWishlist = useStore(state => state.toggleWishlist);

  const isComparing = compareList.includes(product.id);
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="flex flex-col bg-white border border-gray-200 rounded-md p-4 hover:shadow-lg transition-shadow duration-200 h-full relative group">
      <button 
        onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
        className={`absolute top-4 right-4 z-10 p-2 rounded-full shadow-sm bg-white border border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity ${isWishlisted ? 'opacity-100 text-red-500' : 'text-gray-400 hover:text-red-500'}`}
      >
        <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
      </button>
      <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden mb-4 bg-gray-50 mix-blend-multiply flex items-center justify-center p-4">
        <img
          src={product.images[0]}
          alt={product.name}
          className="max-h-full max-w-full object-contain"
        />
        {product.originalPrice && product.originalPrice > product.price && (
          <span className="absolute top-2 left-2 bg-[#cc0c39] text-white px-2 py-1 text-xs font-bold rounded-sm">
            Save {Math.round((1 - product.price / product.originalPrice) * 100)}%
          </span>
        )}
      </Link>
      
      <div className="flex flex-col flex-1">
        <Link to={`/product/${product.id}`} className="text-[15px] text-gray-900 hover:text-[#c45500] line-clamp-2 mb-1">
          {product.name}
        </Link>
        
        <div className="flex items-center gap-1 mb-1">
          <div className="flex text-[#ffa41c]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
            ))}
          </div>
          <span className="text-sm text-[#007185] hover:text-[#c45500] hover:underline ml-1">
            {product.reviewsCount}
          </span>
        </div>

        <div className="flex items-baseline gap-1 mt-1 mb-2">
          <span className="text-sm font-medium relative top-[-0.3em]">$</span>
          <Price amount={product.price} className="text-2xl font-semibold" />
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through ml-1">
              <Price amount={product.originalPrice} />
            </span>
          )}
        </div>

        <div className="mt-auto pt-3 flex flex-col gap-2">
          <Button 
            className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-gray-900 rounded-full h-9 shadow-sm"
            onClick={(e) => {
              e.preventDefault();
              addToCart(product, 1, product.colors?.[0], product.sizes?.[0]);
            }}
          >
            Add to cart
          </Button>
          <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer w-fit">
            <input 
              type="checkbox" 
              className="rounded border-gray-300 text-[#ff6a00] focus:ring-[#ff6a00]"
              checked={isComparing}
              onChange={() => toggleCompare(product.id)}
            />
            Compare
          </label>
        </div>
      </div>
    </div>
  );
}

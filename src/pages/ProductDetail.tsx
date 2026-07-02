import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, MapPin, ChevronRight, Lock } from 'lucide-react';
import { products } from '../data';
import { useStore } from '../store';
import { formatPrice, cn } from '../lib/utils';
import { Button } from '../components/ui/Button';

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find(p => p.id === id);
  const addToCart = useStore(state => state.addToCart);

  const [mainImage, setMainImage] = useState(product?.images[0] || '');
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || '');
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '');
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <Button onClick={() => navigate('/shop')}>Return to Shop</Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
    navigate('/checkout');
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-white py-2 px-4 sm:px-6 lg:px-8 border-b border-gray-200">
        <nav className="flex items-center text-xs text-gray-500 space-x-1">
          <Link to="/" className="hover:underline">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/shop" className="hover:underline">Shop</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to={`/shop?category=${product.category}`} className="hover:underline capitalize">
            {product.category.replace('-', ' ')}
          </Link>
        </nav>
      </div>

      <div className="max-w-[1500px] mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Left Column - Images */}
          <div className="md:col-span-5 flex flex-col sm:flex-row gap-4">
            <div className="flex sm:flex-col gap-2 overflow-x-auto sm:overflow-y-auto sm:w-16 hide-scrollbar">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onMouseEnter={() => setMainImage(img)}
                  className={cn(
                    "relative h-12 w-12 flex-shrink-0 rounded-md border p-1",
                    mainImage === img ? "border-[#e77600] shadow-[0_0_3px_#e77600]" : "border-gray-200 hover:border-gray-400"
                  )}
                >
                  <img src={img} alt="Thumbnail" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
            
            <div className="relative flex-1 bg-white p-4 items-center justify-center flex">
              <img src={mainImage} alt={product.name} className="max-h-[500px] max-w-full object-contain cursor-zoom-in mix-blend-multiply" />
            </div>
          </div>

          {/* Center Column - Product Info */}
          <div className="md:col-span-4 lg:col-span-5 flex flex-col">
            <h1 className="text-2xl font-medium leading-tight text-gray-900 mb-2">
              {product.name}
            </h1>
            
            <Link to="#" className="text-sm text-[#007185] hover:text-[#c45500] hover:underline mb-2">
              Visit the {product.brand} Store
            </Link>

            <div className="flex items-center gap-4 mb-2 pb-2 border-b border-gray-200">
              <div className="flex items-center gap-1 cursor-pointer group">
                <div className="flex text-[#ffa41c]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
                  ))}
                </div>
                <ChevronRight className="h-3 w-3 text-gray-500" />
                <span className="text-sm text-[#007185] group-hover:text-[#c45500] group-hover:underline">{product.reviewsCount} ratings</span>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-medium relative top-[-0.3em]">$</span>
                <span className="text-3xl font-semibold">{Math.floor(product.price)}</span>
                <span className="text-lg font-medium relative top-[-0.3em]">
                  {(product.price % 1).toFixed(2).substring(2)}
                </span>
              </div>
              {product.originalPrice && (
                <div className="text-sm text-gray-500 mt-1">
                  List Price: <span className="line-through">{formatPrice(product.originalPrice)}</span>
                </div>
              )}
            </div>

            {/* Options */}
            <div className="space-y-4 mb-6">
              {product.colors && product.colors.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-2">Color: <span className="font-bold text-gray-900">{selectedColor}</span></h3>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map(color => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={cn(
                          "px-3 py-1.5 text-sm border rounded-sm transition-all",
                          selectedColor === color 
                            ? "border-[#e77600] ring-1 ring-[#e77600] bg-orange-50/20" 
                            : "border-gray-300 hover:border-gray-400 bg-white"
                        )}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.sizes && product.sizes.length > 0 && (
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-sm font-medium text-gray-900">Size:</h3>
                  </div>
                  <select 
                    className="w-full sm:w-48 border border-gray-300 rounded-md py-1.5 px-3 text-sm focus:border-[#e77600] focus:ring-1 focus:ring-[#e77600] outline-none shadow-sm"
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                  >
                    {product.sizes.map(size => (
                      <option key={size} value={size}>{size}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-gray-200">
               <h3 className="text-base font-bold text-gray-900 mb-2">About this item</h3>
               <ul className="list-disc pl-5 space-y-1 text-sm text-gray-800">
                 {product.features.map((feature, i) => (
                   <li key={i}>{feature}</li>
                 ))}
                 <li>{product.description}</li>
               </ul>
            </div>
          </div>

          {/* Right Column - Buy Box */}
          <div className="md:col-span-3 lg:col-span-2">
            <div className="border border-gray-200 rounded-lg p-4 bg-white sticky top-4 shadow-sm">
              <div className="text-2xl font-semibold mb-2">
                {formatPrice(product.price)}
              </div>
              <div className="text-sm text-gray-600 mb-4">
                FREE Returns
              </div>
              
              <div className="text-sm mb-4 leading-relaxed">
                <span className="text-[#007185] hover:underline cursor-pointer font-medium">FREE delivery</span> <span className="font-bold">Wednesday, October 25</span>. Order within <span className="text-[#007185]">12 hrs 30 mins</span>
              </div>
              
              <div className="flex items-center gap-1 mb-4 text-sm font-medium">
                <MapPin className="h-4 w-4" />
                <span className="text-[#007185] hover:underline cursor-pointer">Deliver to United States</span>
              </div>

              <div className="text-lg text-[#007600] font-medium mb-4">
                In Stock
              </div>

              <div className="mb-4">
                <select 
                  className="bg-[#f0f2f2] border border-[#d5d9d9] rounded-md py-1.5 px-3 text-sm focus:border-[#e77600] focus:ring-1 focus:ring-[#e77600] outline-none shadow-sm w-full"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                >
                  {[...Array(Math.min(10, product.stock))].map((_, i) => (
                    <option key={i+1} value={i+1}>Quantity: {i+1}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2 mb-4">
                <button 
                  onClick={handleAddToCart}
                  className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-sm text-gray-900 rounded-full py-2 shadow-sm font-medium transition-colors"
                >
                  Add to Cart
                </button>
                <button 
                  onClick={handleBuyNow}
                  className="w-full bg-[#ffa41c] hover:bg-[#fa8900] text-sm text-gray-900 rounded-full py-2 shadow-sm font-medium transition-colors"
                >
                  Buy Now
                </button>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                <Lock className="h-4 w-4" />
                <span className="text-[#007185] hover:underline cursor-pointer font-medium">Secure transaction</span>
              </div>
              
              <div className="text-xs text-gray-500 space-y-1">
                <div className="flex justify-between">
                  <span className="w-20">Ships from</span>
                  <span className="flex-1 text-right text-gray-900 font-medium">Expro.com</span>
                </div>
                <div className="flex justify-between">
                  <span className="w-20">Sold by</span>
                  <span className="flex-1 text-right text-gray-900 font-medium">Expro.com</span>
                </div>
                <div className="flex justify-between">
                  <span className="w-20">Returns</span>
                  <span className="flex-1 text-right text-[#007185] hover:underline cursor-pointer">Eligible for Return</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

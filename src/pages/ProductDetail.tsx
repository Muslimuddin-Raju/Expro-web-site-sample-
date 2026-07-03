import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, MapPin, ChevronRight, Lock, Bell, CheckCircle, Twitter, Facebook, Link2, Check } from 'lucide-react';
import { products } from '../data';
import { useStore } from '../store';
import { cn } from '../lib/utils';
import { Price, useCurrencyConverter } from '../components/ui/Price';
import { Button } from '../components/ui/Button';
import { ProductReviews } from '../components/product/ProductReviews';
import { ProductCard } from '../components/product/ProductCard';
import { Skeleton } from '../components/ui/Skeleton';
import { useEffect } from 'react';

export function ProductDetail() {
  const { format, rate, currency } = useCurrencyConverter();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find(p => p.id === id);
  const recommendedProducts = products.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 4);
  const addToCart = useStore(state => state.addToCart);

  const [mainImage, setMainImage] = useState(product?.images[0] || '');
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || '');
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [showZoom, setShowZoom] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const [notifyEmail, setNotifyEmail] = useState('');
  const [copied, setCopied] = useState(false);
  const [isNotifying, setIsNotifying] = useState(false);
  const [notifySuccess, setNotifySuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [id]);

  
  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyEmail) return;
    setIsNotifying(true);
    setTimeout(() => {
      setIsNotifying(false);
      setNotifySuccess(true);
      setNotifyEmail('');
      setTimeout(() => setNotifySuccess(false), 5000);
    }, 1000);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - left) / width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - top) / height) * 100));
    setZoomPos({ x, y });
  };

  if (isLoading) {
    return (
      <div className="bg-white min-h-screen pb-12">
        <div className="bg-gray-100 py-2 px-4 mb-4">
           <Skeleton className="h-4 w-1/3" />
        </div>
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-10 gap-8">
            <div className="md:col-span-5 flex flex-col sm:flex-row gap-4">
               <div className="flex sm:flex-col gap-2">
                 <Skeleton className="h-12 w-12 rounded" />
                 <Skeleton className="h-12 w-12 rounded" />
               </div>
               <Skeleton className="h-[400px] w-full rounded" />
            </div>
            <div className="md:col-span-3 lg:col-span-3 space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-24 w-full" />
            </div>
            <div className="md:col-span-3 lg:col-span-2">
              <Skeleton className="h-[300px] w-full rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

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
            
            <div 
              className="relative flex-1 bg-white p-4 items-center justify-center flex overflow-hidden cursor-crosshair group"
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setShowZoom(false)}
              onMouseEnter={() => setShowZoom(true)}
            >
              <img 
                src={mainImage} 
                alt={product.name} 
                className={`max-h-[500px] max-w-full object-contain mix-blend-multiply transition-opacity duration-200 ${showZoom ? 'opacity-0' : 'opacity-100'}`} 
              />
              {showZoom && (
                <div 
                  className="absolute inset-0 bg-no-repeat pointer-events-none"
                  style={{
                    backgroundImage: `url(${mainImage})`,
                    backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                    backgroundSize: '250%',
                    backgroundColor: 'white'
                  }}
                />
              )}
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
              <div className="flex items-baseline gap-2 text-3xl font-semibold">
                <Price amount={product.price} />
              </div>
              {product.originalPrice && (
                <div className="text-sm text-gray-500 mt-1">
                  List Price: <span className="line-through"><Price amount={product.originalPrice} /></span>
                </div>
              )}
            </div>

            {/* Notify Me Feature */}
            <div className="bg-blue-50/50 border border-blue-100 rounded-md p-4 mb-6">
              <div className="flex items-start gap-3">
                <div className="bg-blue-100 p-1.5 rounded-full text-blue-600 mt-0.5">
                  <Bell className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">Price Drop Alert</h4>
                  <p className="text-xs text-gray-600 mb-3">Get notified when this item goes on sale.</p>
                  
                  {notifySuccess ? (
                    <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 px-3 py-2 rounded border border-green-200">
                      <CheckCircle className="w-4 h-4" />
                      <span>Alert set! We'll email you if the price drops.</span>
                    </div>
                  ) : (
                    <form onSubmit={handleNotifySubmit} className="flex gap-2">
                      <input
                        type="email"
                        required
                        placeholder="Enter your email"
                        value={notifyEmail}
                        onChange={(e) => setNotifyEmail(e.target.value)}
                        className="flex-1 text-sm border border-gray-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      />
                      <Button 
                        type="submit" 
                        disabled={isNotifying}
                        className="bg-blue-600 hover:bg-blue-700 text-white text-xs py-1.5 px-4 h-auto"
                      >
                        {isNotifying ? 'Setting...' : 'Notify Me'}
                      </Button>
                    </form>
                  )}
                </div>
              </div>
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
            <div className="pt-4 mt-6 border-t border-gray-200">
               <h3 className="text-sm font-bold text-gray-900 mb-3">Share</h3>
               <div className="flex gap-2">
                 <button onClick={() => window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent('Check out this ' + product.name)}`, '_blank')} className="px-3 py-1.5 border border-gray-300 rounded-full hover:bg-gray-50 flex items-center gap-2 text-sm text-gray-700 transition-colors">
                   <Twitter className="w-4 h-4 text-[#1DA1F2]" /> Twitter
                 </button>
                 <button onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank')} className="px-3 py-1.5 border border-gray-300 rounded-full hover:bg-gray-50 flex items-center gap-2 text-sm text-gray-700 transition-colors">
                   <Facebook className="w-4 h-4 text-[#4267B2]" /> Facebook
                 </button>
                 <button onClick={() => { navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 2000); }} className="px-3 py-1.5 border border-gray-300 rounded-full hover:bg-gray-50 flex items-center gap-2 text-sm text-gray-700 transition-colors">
                   {copied ? <Check className="w-4 h-4 text-green-600" /> : <Link2 className="w-4 h-4 text-gray-600" />}
                   {copied ? 'Copied' : 'Copy Link'}
                 </button>
               </div>
            </div>
          </div>

          {/* Right Column - Buy Box */}
          <div className="md:col-span-3 lg:col-span-2">
            <div className="border border-gray-200 rounded-lg p-4 bg-white sticky top-4 shadow-sm">
              <div className="text-2xl font-semibold mb-2">
                <Price amount={product.price} />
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

        {/* Recommended Products */}
        {recommendedProducts.length > 0 && (
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Recommended for You</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        <ProductReviews productId={product.id} />
      </div>
    </div>
  );
}

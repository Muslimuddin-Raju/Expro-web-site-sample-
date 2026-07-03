import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { products, categories } from '../data';
import { ProductCard } from '../components/product/ProductCard';
import { Skeleton } from '../components/ui/Skeleton';
import { Button } from '../components/ui/Button';
import { useCurrencyConverter, currencySymbols } from '../components/ui/Price';

export function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const searchCategory = searchParams.get('category');
  const searchQuery = searchParams.get('search');
  const searchSort = searchParams.get('sort');
  const searchFilter = searchParams.get('filter');
  
  // Local filter state
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    searchCategory ? [searchCategory] : []
  );
  
  const [sortBy, setSortBy] = useState(searchSort || 'featured');
  const maxProductPrice = Math.max(...products.map(p => p.price));
  const [priceRange, setPriceRange] = useState<[number, number]>([0, maxProductPrice]);
  const { rate, currency } = useCurrencyConverter();
  const minLocal = Math.round(priceRange[0] * rate);
  const maxLocal = Math.round(priceRange[1] * rate);
  const maxLocalPrice = Math.round(maxProductPrice * rate);
  const symbol = currencySymbols[currency] || '\$';
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [searchQuery, selectedCategories, sortBy, searchFilter, currentPage]);

  // Sync state when URL changes
  React.useEffect(() => {
    if (searchCategory && !selectedCategories.includes(searchCategory)) {
      setSelectedCategories([searchCategory]);
    } else if (!searchCategory && searchParams.size === 0) {
      setSelectedCategories([]);
    }
    
    if (searchSort) {
      setSortBy(searchSort);
    } else if (searchParams.size === 0) {
      setSortBy('featured');
    }
  }, [searchParams, searchCategory, searchSort]);

  // Reset to page 1 when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategories, sortBy, searchFilter, priceRange]);

  const toggleCategory = (slug: string) => {
    setSelectedCategories(prev => 
      prev.includes(slug) ? prev.filter(c => c !== slug) : [...prev, slug]
    );
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = products;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q)
      );
    }

    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }

    if (searchFilter === 'deals') {
      result = result.filter(p => !!p.originalPrice);
    }

    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case 'price-low':
        return [...result].sort((a, b) => a.price - b.price);
      case 'price-high':
        return [...result].sort((a, b) => b.price - a.price);
      case 'newest':
        return [...result].sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
      case 'rating':
        return [...result].sort((a, b) => b.rating - a.rating);
      default: // featured
        return [...result].sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
    }
  }, [searchQuery, selectedCategories, sortBy, searchFilter, priceRange]);

  // Pagination logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };


  return (
    <div className="bg-white">
      {/* Page Header */}
      <div className="bg-gray-50 border-b border-gray-100 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-serif font-bold tracking-tight text-gray-900 mb-4">
            {searchQuery ? `Search Results for "${searchQuery}"` : 'All Products'}
          </h1>
          <p className="text-gray-500 max-w-2xl">
            Browse our complete collection of meticulously crafted products designed for modern living.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden flex justify-between items-center pb-4 border-b border-gray-200">
            <Button variant="outline" onClick={() => setIsFilterOpen(!isFilterOpen)}>
              <Filter className="mr-2 h-4 w-4" /> Filters
            </Button>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Sort by:</span>
              <select 
                className="text-sm border-gray-300 rounded-md focus:ring-gray-900 focus:border-gray-900"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {/* Sidebar Filters */}
          <div className={`lg:w-64 flex-shrink-0 ${isFilterOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="sticky top-24 space-y-8">
              
              <div className="flex items-center gap-2 font-semibold text-gray-900 pb-4 border-b border-gray-200">
                <SlidersHorizontal className="h-5 w-5" /> Filters
              </div>

              {/* Categories */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Category</h3>
                <div className="space-y-3">
                  {categories.map((category) => (
                    <label key={category.id} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-gray-300 text-gray-900 focus:ring-gray-900"
                        checked={selectedCategories.includes(category.slug)}
                        onChange={() => toggleCategory(category.slug)}
                      />
                      <span className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                        {category.name}
                      </span>
                    </label>
                  ))}
                </div>
              </div>


              
              {/* Price Range */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Price Range ({currency})</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 relative">
                      <label className="text-xs text-gray-500 mb-1 block">Min Price</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-2 flex items-center text-gray-500 text-sm pointer-events-none">{symbol}</span>
                        <input 
                          type="number" 
                          min="0" 
                          max={maxLocal} 
                          value={minLocal} 
                          onChange={(e) => setPriceRange([Number(e.target.value) / rate, priceRange[1]])}
                          className="w-full text-sm border-gray-300 rounded-md focus:ring-gray-900 focus:border-gray-900 p-2 pl-6 border"
                        />
                      </div>
                    </div>
                    <div className="flex-1 relative">
                      <label className="text-xs text-gray-500 mb-1 block">Max Price</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-2 flex items-center text-gray-500 text-sm pointer-events-none">{symbol}</span>
                        <input 
                          type="number" 
                          min={minLocal} 
                          max={maxLocalPrice} 
                          value={maxLocal} 
                          onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value) / rate])}
                          className="w-full text-sm border-gray-300 rounded-md focus:ring-gray-900 focus:border-gray-900 p-2 pl-6 border"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="pt-2 relative h-10">
                    {/* Background track */}
                    <div className="absolute top-4 left-0 w-full h-1 bg-gray-200 rounded-full" />
                    {/* Active track */}
                    <div 
                      className="absolute top-4 h-1 bg-gray-900 rounded-full" 
                      style={{ 
                        left: `${(minLocal / maxLocalPrice) * 100}%`,
                        right: `${100 - (maxLocal / maxLocalPrice) * 100}%`
                      }} 
                    />
                    
                    {/* Min Thumb */}
                    <input 
                      type="range"
                      min="0"
                      max={maxLocalPrice}
                      value={minLocal}
                      onChange={(e) => {
                        const val = Math.min(Number(e.target.value), maxLocal - 1);
                        setPriceRange([val / rate, priceRange[1]]);
                      }}
                      className="absolute top-3 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-gray-900 [&::-webkit-slider-thumb]:rounded-full cursor-pointer z-10"
                    />
                    
                    {/* Max Thumb */}
                    <input 
                      type="range"
                      min="0"
                      max={maxLocalPrice}
                      value={maxLocal}
                      onChange={(e) => {
                        const val = Math.max(Number(e.target.value), minLocal + 1);
                        setPriceRange([priceRange[0], val / rate]);
                      }}
                      className="absolute top-3 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-gray-900 [&::-webkit-slider-thumb]:rounded-full cursor-pointer z-20"
                    />
                  </div>
                </div>
              </div>
              {/* Clear Filters */}
              {(selectedCategories.length > 0 || priceRange[0] > 0 || priceRange[1] < maxProductPrice) && (
                <button 
                  onClick={() => {
                    setSelectedCategories([]);
                    setSearchParams({});
                    setPriceRange([0, maxProductPrice]);
                  }}
                  className="text-sm font-medium text-red-600 hover:text-red-700 underline-offset-4 hover:underline"
                >
                  Clear all filters
                </button>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Desktop Sort */}
            <div className="hidden lg:flex justify-between items-center mb-8 pb-4 border-b border-gray-100">
              <p className="text-sm text-gray-500">
                Showing <span className="font-medium text-gray-900">
                  {filteredProducts.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}-
                  {Math.min(currentPage * itemsPerPage, filteredProducts.length)}
                </span> of <span className="font-medium text-gray-900">{filteredProducts.length}</span> products
              </p>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500">Sort by:</span>
                <select 
                  className="text-sm border-gray-200 rounded-md focus:ring-gray-900 focus:border-gray-900 py-1.5 pl-3 pr-8"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Featured</option>
                  <option value="newest">Newest Arrivals</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            {isLoading ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="flex flex-col gap-4">
                      <Skeleton className="aspect-square w-full rounded-lg" />
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-4 w-1/2" />
                      </div>
                      <div className="flex gap-2">
                         <Skeleton className="h-8 w-1/4" />
                         <Skeleton className="h-8 w-1/4" />
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : filteredProducts.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
                  {currentProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                
                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center mt-12 space-x-2">
                    <Button
                      variant="outline"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      Previous
                    </Button>
                    
                    <div className="flex space-x-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`w-10 h-10 rounded-md flex items-center justify-center text-sm font-medium transition-colors ${
                            currentPage === page
                              ? 'bg-gray-900 text-white'
                              : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                          }`}
                        >
                          {page}
                        </button>
                      ))}
                    </div>

                    <Button
                      variant="outline"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      Next
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <Filter className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500 max-w-md mx-auto mb-6">
                  We couldn't find anything matching your current filters. Try adjusting your search or clearing filters.
                </p>
                <Button onClick={() => {
                  setSelectedCategories([]);
                  setSearchParams({});
                  setPriceRange([0, maxProductPrice]);
                }}>
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

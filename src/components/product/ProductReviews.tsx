import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { useStore } from '../../store';
import { Button } from '../ui/Button';

interface ProductReviewsProps {
  productId: string;
}

export function ProductReviews({ productId }: ProductReviewsProps) {
  const allReviews = useStore(state => state.reviews);
  const reviews = allReviews.filter(r => r.productId === productId);
  const addReview = useStore(state => state.addReview);
  
  const [rating, setRating] = useState(5);
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');
  const [hoveredRating, setHoveredRating] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author || !text) return;
    
    addReview({
      id: Math.random().toString(36).substring(7),
      productId,
      author,
      rating,
      date: new Date().toISOString().split('T')[0],
      text
    });
    
    setAuthor('');
    setText('');
    setRating(5);
  };

  return (
    <div className="border-t border-gray-200 mt-12 pt-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-8">Customer Reviews</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Write a Review</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      className="focus:outline-none"
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      onClick={() => setRating(star)}
                    >
                      <Star 
                        className={`w-6 h-6 ${
                          star <= (hoveredRating || rating) 
                            ? 'text-[#ffa41c] fill-current' 
                            : 'text-gray-300'
                        }`} 
                      />
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input 
                  type="text" 
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  required
                  className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-[#ff6a00] focus:border-transparent outline-none text-sm"
                  placeholder="John Doe"
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Review</label>
                <textarea 
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  required
                  className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-[#ff6a00] focus:border-transparent outline-none h-24 resize-none text-sm"
                  placeholder="What did you like or dislike?"
                />
              </div>
              
              <Button type="submit" className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-gray-900 shadow-sm border border-yellow-400">
                Submit Review
              </Button>
            </form>
          </div>
        </div>
        
        <div className="md:col-span-2">
          {reviews.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No reviews yet. Be the first to write a review!
            </div>
          ) : (
            <div className="space-y-6">
              {reviews.map(review => (
                <div key={review.id} className="border-b border-gray-100 pb-6 last:border-0">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-600">
                      {review.author.charAt(0).toUpperCase()}
                    </div>
                    <span className="font-bold text-gray-900 text-sm">{review.author}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex text-[#ffa41c]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`} />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500 font-medium">Reviewed on {new Date(review.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  
                  <p className="text-gray-800 text-sm">{review.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

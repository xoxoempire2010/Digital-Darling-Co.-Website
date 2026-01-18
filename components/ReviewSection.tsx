import React, { useState } from 'react';
import { Star, User } from 'lucide-react';
import { Review } from '../types';

interface ReviewSectionProps {
  reviews: Review[];
  onAddReview: (reviewData: { username: string; rating: number; comment: string }) => void;
}

export const ReviewSection: React.FC<ReviewSectionProps> = ({ reviews, onAddReview }) => {
  const [username, setUsername] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && comment) {
      onAddReview({ username, rating, comment });
      setUsername('');
      setComment('');
      setRating(5);
    }
  };

  return (
    <div className="mt-12 border-t border-dashed border-pink-200 pt-8">
      <h3 className="font-serif text-3xl font-bold text-slate-800 mb-8">Customer Reviews</h3>

      {/* Reviews List */}
      <div className="space-y-6 mb-12">
        {reviews.length === 0 ? (
          <p className="text-slate-500 italic">No reviews yet. Be the first to share your thoughts!</p>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="bg-slate-50 p-6 rounded-2xl border border-pink-100">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center text-pink-500">
                    <User size={16} />
                  </div>
                  <span className="font-bold text-slate-700">{review.username}</span>
                </div>
                <span className="text-xs text-slate-400">{review.date}</span>
              </div>
              <div className="flex text-yellow-400 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "" : "text-slate-300"} />
                ))}
              </div>
              <p className="text-slate-600">{review.comment}</p>
            </div>
          ))
        )}
      </div>

      {/* Write Review Form */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h4 className="font-serif text-xl font-bold text-slate-800 mb-6">Write a Review</h4>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Rating</label>
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`transition-transform hover:scale-110 ${rating >= star ? 'text-yellow-400' : 'text-slate-300'}`}
                >
                  <Star size={24} fill={rating >= star ? "currentColor" : "none"} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Name</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-pink-100 focus:border-pink-300 focus:outline-none"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Comment</label>
            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-pink-100 focus:border-pink-300 focus:outline-none"
              placeholder="What did you think?"
            />
          </div>

          <button
            type="submit"
            className="px-8 py-3 bg-slate-800 text-white rounded-xl font-bold hover:bg-pink-500 transition-colors"
          >
            Submit Review
          </button>
        </form>
      </div>
    </div>
  );
};
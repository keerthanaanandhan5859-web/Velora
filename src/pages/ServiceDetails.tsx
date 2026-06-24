import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, Clock, Sparkles, ArrowLeft } from 'lucide-react';
import { services } from '../data';
import { useStore } from '../store/useStore';

export default function ServiceDetails() {
  const { id } = useParams<{ id: string }>();
  const service = services.find(s => s.id === id);
  const { reviews, addReview, userProfile, isAuthenticated, bookings } = useStore();
  const serviceReviews = reviews.filter(r => r.serviceId === id);
  const hasCompletedBooking = bookings.some(b => b.serviceId === id && b.status === 'Completed');
  
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  
  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Service not found</h2>
          <Link to="/services" className="text-violet-600 hover:text-violet-800 font-medium">
            &larr; Back to Services
          </Link>
        </div>
      </div>
    );
  }

  const averageRating = serviceReviews.length > 0 
    ? (serviceReviews.reduce((acc, curr) => acc + curr.rating, 0) / serviceReviews.length).toFixed(1)
    : service.rating;

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) return;
    
    addReview({
      id: `R-${Date.now()}`,
      serviceId: service.id,
      userName: userProfile.name,
      rating,
      comment,
      date: new Date().toISOString().split('T')[0],
    });
    
    setComment('');
    setRating(5);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/services" className="inline-flex items-center text-slate-500 hover:text-slate-800 mb-8 font-medium transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to all services
        </Link>
        
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200 mb-12">
          <div className="h-64 sm:h-96 relative">
            <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
            {service.isPremium && (
              <div className="absolute top-4 right-4 bg-slate-900 text-white text-sm font-bold px-4 py-2 rounded-full flex items-center gap-1.5 shadow-lg">
                <Sparkles className="h-4 w-4 text-pink-500" /> Premium
              </div>
            )}
          </div>
          <div className="p-8 sm:p-12">
            <div className="text-sm text-violet-600 font-bold mb-3 uppercase tracking-wide">
              {service.category}
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 mb-4">{service.name}</h1>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">{service.description}</p>
            
            <div className="flex flex-wrap items-center justify-between gap-6 pt-8 border-t border-slate-100">
              <div className="flex gap-8">
                <div>
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Price</div>
                  <div className="text-3xl font-extrabold text-slate-900">₹{service.price}</div>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Duration</div>
                  <div className="text-xl font-bold text-slate-700 flex items-center gap-1 mt-1">
                    <Clock className="w-5 h-5 text-slate-400" /> {service.duration}
                  </div>
                </div>
              </div>
              <Link 
                to={`/booking?service=${service.id}`} 
                className="px-8 py-4 bg-violet-600 text-white font-bold rounded-xl hover:bg-violet-700 transition shadow-lg text-lg"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-2">
            Reviews & Ratings
            <span className="bg-slate-100 text-slate-700 text-sm px-3 py-1 rounded-full">{serviceReviews.length}</span>
          </h2>
          
          <div className="flex items-center gap-4 mb-12 bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <div className="text-5xl font-extrabold text-slate-900">{averageRating}</div>
            <div>
              <div className="flex text-yellow-400 mb-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className={`w-5 h-5 ${star <= Number(averageRating) ? 'fill-current' : 'text-slate-300'}`} />
                ))}
              </div>
              <div className="text-sm text-slate-500 font-medium">Based on {serviceReviews.length > 0 ? serviceReviews.length : 'platform'} ratings</div>
            </div>
          </div>

          <div className="space-y-8 mb-12">
            {serviceReviews.length === 0 ? (
              <p className="text-slate-500 text-center py-8">No reviews yet for this service.</p>
            ) : (
              serviceReviews.map((review) => (
                <div key={review.id} className="border-b border-slate-100 pb-8 last:border-0 last:pb-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="font-bold text-slate-900">{review.userName}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{review.date}</div>
                    </div>
                    <div className="flex text-yellow-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className={`w-4 h-4 ${star <= review.rating ? 'fill-current' : 'text-slate-200'}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-slate-600 mt-3">{review.comment}</p>
                </div>
              ))
            )}
          </div>

          {isAuthenticated ? (
            hasCompletedBooking ? (
              <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Leave a Review</h3>
                <form onSubmit={handleSubmitReview}>
                  <div className="mb-6">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className={`p-1 transition-colors ${star <= rating ? 'text-yellow-400' : 'text-slate-300 hover:text-yellow-200'}`}
                        >
                          <Star className="w-8 h-8 fill-current" />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mb-6">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Your Comment</label>
                    <textarea
                      required
                      rows={4}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-600 focus:outline-none resize-none"
                      placeholder="Share your experience with this service..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-black transition-colors"
                  >
                    Submit Feedback
                  </button>
                </form>
              </div>
            ) : (
              <div className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-100">
                <p className="text-slate-600 font-medium">You can leave a review after completing an appointment for this service.</p>
              </div>
            )
          ) : (
            <div className="bg-violet-50 rounded-2xl p-6 text-center border border-violet-100">
              <p className="text-violet-800 font-medium mb-4">Please log in to leave a review.</p>
              <Link to="/login" className="inline-block px-6 py-2 bg-violet-600 text-white font-bold rounded-xl hover:bg-violet-700 transition">
                Log In
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

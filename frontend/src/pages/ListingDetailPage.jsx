import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';
import MapView from '../components/MapView';
import ConfirmModal from '../components/ConfirmModal';
import { Star, MapPin, Edit3, Trash2, Shield, Loader2, Send } from 'lucide-react';

export default function ListingDetailPage({ showToast }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isLoggedIn } = useAuth();

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Review Form States
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  // Confirmation Modal States
  const [showDeleteListingModal, setShowDeleteListingModal] = useState(false);
  const [deleteListingLoading, setDeleteListingLoading] = useState(false);

  const [reviewToDelete, setReviewToDelete] = useState(null);
  const [deleteReviewLoading, setDeleteReviewLoading] = useState(false);

  useEffect(() => {
    fetchListingDetail();
  }, [id]);

  const fetchListingDetail = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/listings/${id}`);
      if (res.data.success) {
        setListing(res.data.listing);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load listing details.");
    } finally {
      setLoading(false);
    }
  };

  // Delete Listing Handler
  const handleConfirmDeleteListing = async () => {
    setDeleteListingLoading(true);
    try {
      const res = await API.delete(`/listings/${id}`);
      if (res.data.success) {
        if (showToast) showToast("Listing deleted successfully!", "success");
        setShowDeleteListingModal(false);
        navigate('/listings');
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to delete listing.";
      if (showToast) showToast(msg, "error");
    } finally {
      setDeleteListingLoading(false);
    }
  };

  // Instant Real-Time Review Creation
  const handleCreateReview = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setSubmittingReview(true);
    try {
      const res = await API.post(`/listings/${id}/reviews`, {
        review: { rating, comment }
      });
      if (res.data.success) {
        setComment('');
        setRating(5);
        if (showToast) showToast("Review posted successfully!", "success");
        
        setListing((prev) => ({
          ...prev,
          reviews: [...(prev.reviews || []), res.data.review]
        }));
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to post review.";
      if (showToast) showToast(msg, "error");
    } finally {
      setSubmittingReview(false);
    }
  };

  // Confirm Delete Review Handler
  const handleConfirmDeleteReview = async () => {
    if (!reviewToDelete) return;
    setDeleteReviewLoading(true);
    try {
      const res = await API.delete(`/listings/${id}/reviews/${reviewToDelete}`);
      if (res.data.success) {
        if (showToast) showToast("Review deleted!", "success");
        
        setListing((prev) => ({
          ...prev,
          reviews: (prev.reviews || []).filter((r) => String(r._id) !== String(reviewToDelete))
        }));
        setReviewToDelete(null);
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to delete review.";
      if (showToast) showToast(msg, "error");
    } finally {
      setDeleteReviewLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-10 h-10 animate-spin text-rose-500 mb-3" />
        <p className="text-sm font-medium text-slate-500">Loading details...</p>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="max-w-xl mx-auto my-20 p-8 bg-rose-50 text-rose-600 rounded-3xl text-center">
        <p className="font-bold">{error || "Listing not found"}</p>
        <Link to="/" className="inline-block mt-4 text-xs font-bold text-slate-900 underline">
          Back to Listings
        </Link>
      </div>
    );
  }

  // Robust ID Extractor & Owner Check
  const currentUserId = user?._id || user?.id;
  const listingOwnerId = listing.owner?._id || listing.owner;
  const isOwner = currentUserId && listingOwnerId && String(currentUserId) === String(listingOwnerId);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 sm:py-8">
      
      {/* Title & Location Header */}
      <div className="mb-4 sm:mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">{listing.title}</h1>
        <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-slate-600">
          <span className="flex items-center gap-1 font-semibold text-slate-900">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            4.9 ({listing.reviews?.length || 0} reviews)
          </span>
          <span>•</span>
          <span className="flex items-center gap-1 underline">
            <MapPin className="w-4 h-4 text-rose-500" />
            {listing.location}, {listing.country}
          </span>
        </div>
      </div>

      {/* Main Feature Image Container: Responsive Height for Mobile & Desktop */}
      <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-md mb-8">
        <img
          src={listing.image?.url || "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&auto=format&fit=crop&q=80"}
          alt={listing.title}
          className="w-full h-64 sm:h-96 md:h-[480px] object-cover rounded-2xl sm:rounded-3xl"
        />
      </div>

      {/* Details & Booking Sidebar Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
        
        {/* Left Column: Info & Host */}
        <div className="md:col-span-2 space-y-6">
          <div className="pb-6 border-b border-slate-200">
            <h2 className="text-lg font-bold text-slate-900">
              Hosted by {listing.owner?.username || 'Wanderlust Host'}
            </h2>
            <p className="text-xs text-slate-500 mt-1">Category: {listing.category || 'Trending'}</p>
          </div>

          <div className="pb-6 border-b border-slate-200">
            <h3 className="text-sm font-bold text-slate-900 mb-2">About this space</h3>
            <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{listing.description}</p>
          </div>

          {/* Map Location Section */}
          <div className="pt-2">
            <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-rose-500" />
              Where you'll be
            </h3>
            <MapView geometry={listing.geometry} locationTitle={listing.title} />
            <p className="text-xs font-semibold text-slate-500 mt-2">
              {listing.location}, {listing.country}
            </p>
          </div>
        </div>

        {/* Right Column: Pricing & Owner Control Card */}
        <div>
          <div className="sticky top-24 bg-white border border-slate-200 rounded-3xl p-6 shadow-xl space-y-5">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-2xl font-extrabold text-slate-900">₹{listing.price?.toLocaleString('en-IN')}</span>
                <span className="text-sm text-slate-500 font-medium"> / night</span>
              </div>
              <div className="flex items-center gap-1 text-xs font-semibold text-slate-700">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>4.9</span>
              </div>
            </div>

            {/* Reserve Stay Button */}
            <button
              onClick={() => {
                if (showToast) showToast("Stay reserved successfully! (Demo Booking)", "success");
              }}
              className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-3.5 px-4 rounded-2xl text-sm flex items-center justify-center gap-2 transition shadow-md hover:shadow-lg cursor-pointer active:scale-98"
            >
              Reserve Stay
            </button>

            {/* Owner Actions (Edit & Delete Listing) */}
            {isOwner && (
              <div className="pt-4 border-t border-slate-100 space-y-2.5">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-rose-500" /> Owner Controls
                </p>
                <Link
                  to={`/listings/${listing._id}/edit`}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <Edit3 className="w-4 h-4" /> Edit Listing
                </Link>
                <button
                  onClick={() => setShowDeleteListingModal(true)}
                  className="w-full bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" /> Delete Listing
                </button>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Reviews Section */}
      <div className="mt-12 pt-8 border-t border-slate-200">
        
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            {listing.reviews && listing.reviews.length > 0 ? 'All Reviews' : 'No reviews yet...'}
          </h2>
          {(!listing.reviews || listing.reviews.length === 0) && (
            <p className="text-xs text-slate-500 mt-1">Be the first to leave a review for this stay!</p>
          )}
        </div>

        {/* Add Review Form */}
        {isLoggedIn ? (
          <form onSubmit={handleCreateReview} className="bg-slate-50 border border-slate-200 rounded-3xl p-6 mb-8 space-y-4 max-w-2xl">
            <h3 className="text-sm font-bold text-slate-900">Leave a Review</h3>
            
            {/* Rating Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Rating</label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 focus:outline-none cursor-pointer"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Comment Area */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Comment</label>
              <textarea
                rows="3"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience staying here..."
                required
                className="w-full p-3 text-sm bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>

            <button
              type="submit"
              disabled={submittingReview}
              className="bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs py-2.5 px-5 rounded-xl transition flex items-center gap-2 cursor-pointer shadow-md"
            >
              {submittingReview ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" /> Submitting...
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" /> Submit Review
                </>
              )}
            </button>
          </form>
        ) : (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 mb-8 text-xs text-slate-600">
            Please{' '}
            <Link to="/login" state={{ from: `/listings/${id}` }} className="font-bold text-rose-500 underline">
              log in
            </Link>{' '}
            to leave a review.
          </div>
        )}

        {/* Existing Reviews List */}
        {listing.reviews && listing.reviews.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {listing.reviews.map((rev) => {
              const isReviewOwner = currentUserId && rev.author?._id && String(currentUserId) === String(rev.author._id);
              
              return (
                <div key={rev._id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-sm text-slate-900">
                        {rev.author?.username || 'Verified Guest'}
                      </span>
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < rev.rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                      {rev.comment}
                    </p>
                  </div>

                  {isReviewOwner && (
                    <div className="mt-3 pt-3 border-t border-slate-100 flex justify-end">
                      <button
                        onClick={() => setReviewToDelete(rev._id)}
                        className="text-xs font-semibold text-rose-500 hover:text-rose-700 flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Delete Listing Confirmation Modal */}
      <ConfirmModal
        isOpen={showDeleteListingModal}
        onClose={() => setShowDeleteListingModal(false)}
        onConfirm={handleConfirmDeleteListing}
        title="Delete Property Listing?"
        message="Are you sure you want to delete this property? This action cannot be undone."
        confirmText="Delete Listing"
        isDanger={true}
        loading={deleteListingLoading}
      />

      {/* Delete Review Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(reviewToDelete)}
        onClose={() => setReviewToDelete(null)}
        onConfirm={handleConfirmDeleteReview}
        title="Delete Review?"
        message="Are you sure you want to delete your review?"
        confirmText="Delete Review"
        isDanger={true}
        loading={deleteReviewLoading}
      />

    </div>
  );
}

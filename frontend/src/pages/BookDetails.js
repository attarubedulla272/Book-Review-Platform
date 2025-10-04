import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { booksAPI, reviewsAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import StarRating from '../components/StarRating';

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  
  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    reviewText: ''
  });
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    fetchBookDetails();
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchBookDetails = async () => {
    try {
      setLoading(true);
      const response = await booksAPI.getBookById(id);
      setBook(response.data.book);
      setReviews(response.data.book.reviews || []);
    } catch (err) {
      setError('Failed to fetch book details');
    } finally {
      setLoading(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setSubmittingReview(true);
    try {
      await reviewsAPI.addReview(id, reviewForm);
      setShowReviewForm(false);
      setReviewForm({ rating: 5, reviewText: '' });
      fetchBookDetails(); // Refresh to get updated reviews
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await reviewsAPI.deleteReview(reviewId);
        fetchBookDetails(); // Refresh to get updated reviews
      } catch (err) {
        setError('Failed to delete review');
      }
    }
  };

  const handleDeleteBook = async () => {
    if (window.confirm('Are you sure you want to delete this book? This action cannot be undone.')) {
      try {
        await booksAPI.deleteBook(id);
        navigate('/');
      } catch (err) {
        setError('Failed to delete book');
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error && !book) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Book Not Found</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <Link to="/" className="btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Book Header */}
        <div className="card mb-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{book?.title}</h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-2">by {book?.author}</p>
              <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                <span>{book?.genre}</span>
                <span>•</span>
                <span>{book?.year}</span>
                <span>•</span>
                <span>Added by {book?.addedBy?.name}</span>
              </div>
            </div>
            
            {isAuthenticated && book?.addedBy?._id === user?.id && (
              <div className="flex space-x-2">
                <Link
                  to={`/edit-book/${book._id}`}
                  className="btn-secondary"
                >
                  Edit Book
                </Link>
                <button
                  onClick={handleDeleteBook}
                  className="btn-danger"
                >
                  Delete Book
                </button>
              </div>
            )}
          </div>

          <div className="mb-6">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{book?.description}</p>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <StarRating rating={Math.round(book?.averageRating || 0)} readOnly />
                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                  {book?.averageRating?.toFixed(1) || '0.0'}
                </span>
                <span className="text-gray-600 dark:text-gray-400">
                  ({book?.reviewCount || 0} reviews)
                </span>
              </div>
            </div>

            {isAuthenticated && (
              <button
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="btn-primary"
              >
                {showReviewForm ? 'Cancel Review' : 'Write Review'}
              </button>
            )}
          </div>
        </div>

        {/* Review Form */}
        {showReviewForm && (
          <div className="card mb-8">
            <h3 className="text-xl font-semibold mb-4">Write a Review</h3>
            <form onSubmit={handleReviewSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rating
                </label>
                <StarRating
                  rating={reviewForm.rating}
                  onRatingChange={(rating) => setReviewForm({ ...reviewForm, rating })}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Review
                </label>
                <textarea
                  value={reviewForm.reviewText}
                  onChange={(e) => setReviewForm({ ...reviewForm, reviewText: e.target.value })}
                  className="input-field"
                  rows="4"
                  placeholder="Share your thoughts about this book..."
                  required
                />
              </div>
              <div className="flex space-x-2">
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="btn-primary"
                >
                  {submittingReview ? 'Submitting...' : 'Submit Review'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowReviewForm(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Reviews */}
        <div className="card">
          <h3 className="text-xl font-semibold mb-6">Reviews ({reviews.length})</h3>
          
          {reviews.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No reviews yet. Be the first to review this book!</p>
          ) : (
            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review._id} className="border-b border-gray-200 pb-6 last:border-b-0">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900">{review.userId?.name}</h4>
                      <div className="flex items-center space-x-2">
                        <StarRating rating={review.rating} readOnly size="sm" />
                        <span className="text-sm text-gray-600">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    
                    {isAuthenticated && review.userId?._id === user?.id && (
                      <button
                        onClick={() => handleDeleteReview(review._id)}
                        className="text-red-600 hover:text-red-700 text-sm"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                  <p className="text-gray-700 mt-2">{review.reviewText}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetails;

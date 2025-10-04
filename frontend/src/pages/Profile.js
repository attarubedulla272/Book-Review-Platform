import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { booksAPI, reviewsAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';
import StarRating from '../components/StarRating';

const Profile = () => {
  const { user } = useAuth();
  const [userBooks, setUserBooks] = useState([]);
  const [userReviews, setUserReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUserData();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchUserData = async () => {
    try {
      setLoading(true);
      
      // Fetch user's books
      const booksResponse = await booksAPI.getBooks({ addedBy: user.id });
      setUserBooks(booksResponse.data.books);
      
      // Fetch user's reviews
      const reviewsResponse = await reviewsAPI.getUserReviews();
      setUserReviews(reviewsResponse.data.reviews);
    } catch (err) {
      setError('Failed to fetch user data');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBook = async (bookId) => {
    if (window.confirm('Are you sure you want to delete this book? This action cannot be undone.')) {
      try {
        await booksAPI.deleteBook(bookId);
        setUserBooks(userBooks.filter(book => book._id !== bookId));
      } catch (err) {
        setError('Failed to delete book');
      }
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await reviewsAPI.deleteReview(reviewId);
        setUserReviews(userReviews.filter(review => review._id !== reviewId));
      } catch (err) {
        setError('Failed to delete review');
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

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {error && (
            <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {/* Profile Header */}
          <div className="card mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Welcome, {user?.name}</h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">{user?.email}</p>
              </div>
              <Link to="/add-book" className="btn-primary">
                Add New Book
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="card text-center">
              <h3 className="text-2xl font-bold text-primary-600 dark:text-primary-400">{userBooks.length}</h3>
              <p className="text-gray-600 dark:text-gray-400">Books Added</p>
            </div>
            <div className="card text-center">
              <h3 className="text-2xl font-bold text-primary-600 dark:text-primary-400">{userReviews.length}</h3>
              <p className="text-gray-600 dark:text-gray-400">Reviews Written</p>
            </div>
            <div className="card text-center">
              <h3 className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                {userReviews.length > 0 
                  ? (userReviews.reduce((sum, review) => sum + review.rating, 0) / userReviews.length).toFixed(1)
                  : '0.0'
                }
              </h3>
              <p className="text-gray-600 dark:text-gray-400">Average Rating Given</p>
            </div>
          </div>

          {/* My Books */}
          <div className="card mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Books</h2>
              <Link to="/add-book" className="btn-primary">
                Add Book
              </Link>
            </div>

            {userBooks.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500 dark:text-gray-400 mb-4">You haven't added any books yet.</p>
                <Link to="/add-book" className="btn-primary">
                  Add Your First Book
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {userBooks.map((book) => (
                  <div key={book._id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow bg-white dark:bg-gray-800">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{book.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">by {book.author}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{book.genre} • {book.year}</p>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <StarRating rating={Math.round(book.averageRating || 0)} readOnly size="sm" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                          {book.averageRating?.toFixed(1) || '0.0'} ({book.reviewCount || 0} reviews)
                        </span>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Link
                        to={`/book/${book._id}`}
                        className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm font-medium"
                      >
                        View Details
                      </Link>
                      <Link
                        to={`/edit-book/${book._id}`}
                        className="text-gray-600 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 text-sm font-medium"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDeleteBook(book._id)}
                        className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* My Reviews */}
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">My Reviews</h2>
            
            {userReviews.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500 dark:text-gray-400">You haven't written any reviews yet.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {userReviews.map((review) => (
                  <div key={review._id} className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-b-0">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          <Link 
                            to={`/book/${review.bookId._id}`}
                            className="hover:text-primary-600 dark:hover:text-primary-400"
                          >
                            {review.bookId.title}
                          </Link>
                        </h4>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">by {review.bookId.author}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <StarRating rating={review.rating} readOnly size="sm" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => handleDeleteReview(review._id)}
                        className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 mt-2">{review.reviewText}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default Profile;

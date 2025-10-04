const express = require('express');
const router = express.Router();
const {
  getReviews,
  addReview,
  updateReview,
  deleteReview,
  getUserReviews
} = require('../controllers/reviewController');
const { validateReview } = require('../middleware/validation');
const auth = require('../middleware/auth');

// Public routes
router.get('/book/:bookId', getReviews);

// Protected routes
router.post('/book/:bookId', auth, validateReview, addReview);
router.put('/:id', auth, validateReview, updateReview);
router.delete('/:id', auth, deleteReview);
router.get('/user/my-reviews', auth, getUserReviews);

module.exports = router;

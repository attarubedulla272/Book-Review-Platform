const express = require('express');
const router = express.Router();
const {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
} = require('../controllers/bookController');
const { validateBook } = require('../middleware/validation');
const auth = require('../middleware/auth');

// Public routes
router.get('/', getBooks);
router.get('/:id', getBookById);

// Protected routes
router.post('/', auth, validateBook, createBook);
router.put('/:id', auth, validateBook, updateBook);
router.delete('/:id', auth, deleteBook);

module.exports = router;

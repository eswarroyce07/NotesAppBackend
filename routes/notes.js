const express = require('express');
const router = express.Router();
const {
  getNotes,
  getNote,
  createNote,
  updateNote,
  deleteNote
} = require('../controllers/noteController');

// @route   GET /api/notes
// @desc    Get all notes
router.get('/', getNotes);

// @route   GET /api/notes/:id
// @desc    Get single note
router.get('/:id', getNote);

// @route   POST /api/notes
// @desc    Create new note
router.post('/', createNote);

// @route   PUT /api/notes/:id
// @desc    Update note
router.put('/:id', updateNote);

// @route   DELETE /api/notes/:id
// @desc    Delete note
router.delete('/:id', deleteNote);

module.exports = router;
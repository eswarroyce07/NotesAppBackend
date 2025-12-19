const express = require('express');
const router = express.Router();
const {
  getContacts,
  createContact,
  deleteContact
} = require('../controllers/contactController');

// @route   GET /api/contact
// @desc    Get all contacts
router.get('/', getContacts);

// @route   POST /api/contact
// @desc    Submit contact form
router.post('/', createContact);

// @route   DELETE /api/contact/:id
// @desc    Delete contact
router.delete('/:id', deleteContact);

module.exports = router;
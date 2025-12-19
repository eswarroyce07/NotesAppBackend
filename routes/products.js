const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');

// @route   GET /api/products
// @desc    Get all products
router.get('/', getProducts);

// @route   GET /api/products/:id
// @desc    Get single product
router.get('/:id', getProduct);

// @route   POST /api/products
// @desc    Create new product
router.post('/', createProduct);

// @route   PUT /api/products/:id
// @desc    Update product
router.put('/:id', updateProduct);

// @route   DELETE /api/products/:id
// @desc    Delete product
router.delete('/:id', deleteProduct);

module.exports = router;